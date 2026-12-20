#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# nl_ablation.py — 自然语言消融·插件 on/off 对照（队170 窗·2026-12-20）
# ----------------------------------------------------------------------------
# 问：同一条自然语言提示行，有插件（热力学账本：门＋耗散＋自解结算）与无插件
#     （改造前语义：追加式·同前缀全量读回·无门无衰减·D≡0）的结算/守恒读数差在哪？
#     读数对提示行内容是否不敏感？
# 法：同一操作迹（定种子）× 同一提示行族（PL_ON／PL_IRR／PL_SHUF·逐字承引
#     mocks/nl_ablation_prompt_lines.json）× 两臂（off＝改造前语义模拟器／
#     on＝thermo_core 本体）× 每格两跑（确定性核）。纯 CPU·0 网络·0 凭据·
#     临时账本即用即弃。
# 预注册：docs/nl-ablation-prereg.md（先钉后跑·判死线四项按 QMC2 正式环形制·
#     判点 J1–J4 钉死·0 临场改判据）。读数包不入仓（artifacts 政策·指针制）。
# 用法：python3 mcp/nl_ablation.py [--ops 500] [--seed N] [--json] [--out DIR]
#   --check ＝ 冻结读数回归门（digest 对表 mocks/nl_ablation_frozen.json·漂移即 exit 1）
# 出口码：0 全判点达｜1 判点未达（读数已原样落盘）｜2 预算超限｜3 值面缺位｜
#         4 出口件不齐｜9 钉定面指纹漂移
# ============================================================================
import os, sys, json, time, random, hashlib, shutil, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
if HERE not in sys.path:
    sys.path.insert(0, HERE)

import thermo_core as tc  # noqa: E402

BUDGET_S = 600            # 判死线②：预算闸（wall 超限即停·受阻存档）
SETTLE_EVERY = 40
LINES = ("PL_ON", "PL_IRR", "PL_SHUF")
ARMS = ("off", "on")
REQUIRED_THERMO_KEYS = ("verdict", "tick", "epoch", "E0", "phi", "R", "D", "U",
                       "live_rows", "phantoms", "util_A", "util_U", "util_T")
# 判点 J3 不变集（只取记账量面·字符渲染面随文本长度变化＝不入不变集）
INVARIANT_KEYS = ("E0", "phi", "R", "D", "U", "live_rows", "phantoms", "tick",
                  "epoch", "n_reads", "n_tx", "n_rj", "n_ph", "util_A", "util_U",
                  "util_T", "util_R")


def sha16(path):
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()[:16]


def pinned_files():
    return [
        os.path.join(HERE, "thermo_core.py"),
        os.path.abspath(__file__),
        os.path.join(ROOT, "mocks", "nl_ablation_prompt_lines.json"),
    ]


def load_lines():
    with open(os.path.join(ROOT, "mocks", "nl_ablation_prompt_lines.json"), encoding="utf-8") as f:
        d = json.load(f)
    out = {k: d[k] for k in LINES}
    return out, {k: d.get(k) for k in ("note", "PL_IRR_TOKEN_MATCH")}


def make_trace(n_ops, seed):
    """定种子操作迹（与 thermo_demo 同构）：30% 写（六成新笔记·四成改写热键）·
    35% 特定键读·20% 宽读·15% 全量读。迹与臂/提示行无关（同迹异文）。"""
    rng = random.Random(seed)
    hot = ["habit.k%02d" % i for i in range(40)]
    w = [1.0 / ((i + 1) ** 0.8) for i in range(40)]
    note = [0]
    ops = []
    for _ in range(n_ops):
        r = rng.random()
        if r < 0.30:
            if rng.random() < 0.60:
                note[0] += 1
                ops.append(("write", "habit.note.%04d" % note[0], ("new", note[0]), None))
            else:
                k = rng.choices(hot, weights=w)[0]
                ops.append(("write", k, ("hot", rng.randrange(10 ** 6)), None))
        elif r < 0.65:
            k = rng.choices(hot, weights=w)[0]
            ops.append(("read", k, None, k))
        elif r < 0.85:
            ops.append(("read", "habit.", None, None))
        else:
            ops.append(("read", "", None, None))
    return ops


def text_of(nl_line, tag):
    if tag[0] == "new":
        return "%s｜%04d" % (nl_line, tag[1])
    return "%s｜%d" % (nl_line, tag[1])


# ------------------------------------------------------- 臂 off（无插件）----
def run_off(ops, nl_line):
    """改造前语义模拟器（preview.9：追加式·同前缀全量读回·无门无衰减）。
    账面无结算面：守恒核缺位（ABSENT 如实记·非 PASS）·D≡0 按构造。"""
    rows = {}
    st = {"reads": 0, "rows": 0, "chars": 0, "specific": 0, "found": 0}
    for op in ops:
        if op[0] == "write":
            rows[op[1]] = text_of(nl_line, op[2])      # 同键覆盖＝原地替换（无散失面）
        else:
            hits = [(k, t) for k, t in rows.items() if k.startswith(op[1])]
            st["reads"] += 1
            st["rows"] += len(hits)
            st["chars"] += sum(len(k) + len(t) + 2 for k, t in hits)
            if op[3]:
                st["specific"] += 1
                st["found"] += 1 if any(k == op[3] for k, _ in hits) else 0
    return {"injected_rows": len(rows), "live_rows": len(rows), "phantoms": 0,
            "phi": None, "R": None, "D": 0, "U": None, "E0": None,
            "conservation_core": "ABSENT", "conservation_checks": 0,
            "settle_epochs": 0, "ops": len(ops), **st}


# ------------------------------------------------------- 臂 on（有插件）----
def run_on(ops, nl_line, tmpd, tag):
    L = tc.ThermoLedger(os.path.join(tmpd, "ledger_%s.jsonl" % tag), tc.load_cfg())
    checks = [0]
    orig = L._check
    def counted(st):
        checks[0] += 1
        return orig(st)
    L._check = counted
    st = {"reads": 0, "rows": 0, "chars": 0, "specific": 0, "found": 0,
          "phantom_felt": 0, "phantom_lines": 0}
    try:
        for i, op in enumerate(ops, 1):
            if op[0] == "write":
                L.write_entry(op[1], text_of(nl_line, op[2]))
            else:
                hits, _ = L.read_entries(op[1])
                live = [h for h in hits if not h.get("phantom")]
                ph = [h for h in hits if h.get("phantom")]
                st["reads"] += 1
                st["rows"] += len(live)
                st["chars"] += sum(len(h["key"]) + len(h["text"]) + 2 for h in live)
                st["phantom_lines"] += len(ph)
                if op[3]:
                    st["specific"] += 1
                    st["found"] += 1 if any(h["key"] == op[3] for h in live) else 0
                    st["phantom_felt"] += 1 if any(h["key"] == op[3] for h in ph) else 0
            if i % SETTLE_EVERY == 0:
                L.settle(False)
        L.settle(False)  # 期末结算（非终核·在场余额结转）
        rep, _ = L.audit()
    finally:
        shutil.rmtree(tmpd, ignore_errors=True)
    thermo = {k: rep[k] for k in ("verdict", "tick", "epoch", "E0", "phi", "R", "D", "U",
                                 "live_rows", "phantoms", "util_A", "util_U", "util_T",
                                 "util_R", "n_reads", "n_tx", "n_rj", "n_ph")}
    return {"injected_rows": rep["live_rows"] + rep["phantoms"], **st,
            "conservation_core": rep["verdict"], "conservation_checks": checks[0],
            "settle_epochs": rep["epoch"], "thermo": thermo}


# ------------------------------------------------------------- 行使面 ----
def _missing(v):
    if v is None:
        return True
    return isinstance(v, float) and (v != v)


def exercise(ops, seed, out_dir, wall_t0):
    lines, meta = load_lines()
    cells = {}
    for arm in ARMS:
        for name in LINES:
            reps = []
            for rep_i in (1, 2):
                tmpd = tempfile.mkdtemp(prefix="nl170_")
                try:
                    if arm == "off":
                        r = run_off(ops, lines[name])
                    else:
                        r = run_on(ops, lines[name], tmpd, "%s_%s_%d" % (arm, name, rep_i))
                finally:
                    shutil.rmtree(tmpd, ignore_errors=True)
                reps.append(r)
            a, b = reps
            digest_a = hashlib.sha256(json.dumps(a, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
            digest_b = hashlib.sha256(json.dumps(b, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
            # 判死线③：值面缺位核（on 臂热力学面必齐；off 臂结算面缺位＝ABSENT 系构造如实注·非缺位）
            missing = []
            if arm == "on":
                th = a["thermo"]
                missing = [k for k in REQUIRED_THERMO_KEYS if _missing(th.get(k))]
                missing += [k for k in ("conservation_core", "conservation_checks") if _missing(a.get(k))]
            cells["%s|%s" % (arm, name)] = {"run1": a, "run2_digest_equal": digest_a == digest_b,
                                             "digest": digest_a[:16], "missing": missing}
            if time.time() - wall_t0 > BUDGET_S:
                raise SystemExit(2)
    return cells, lines, meta


def judge(cells):
    """判点 J1–J4（预注册钉死·读数机械呈现·判定归主控验收位）。"""
    j = {}
    on = {k: v["run1"] for k, v in cells.items() if k.startswith("on|")}
    off = {k: v["run1"] for k, v in cells.items() if k.startswith("off|")}
    # J1 守恒核：on 臂每格每操作后守恒核（_check）全过＝0 破坏·verdict SELF-CONSISTENT
    j["J1_conservation"] = all(r["conservation_core"] == "SELF-CONSISTENT" for r in on.values()) \
        and all(cells[k]["run2_digest_equal"] for k in on)
    # J2 结算面：on 臂 D>0 且结算 epoch≥1；off 臂 D≡0 按构造
    j["J2_settlement_alive"] = all(r["thermo"]["D"] > 0 and r["settle_epochs"] >= 1 for r in on.values()) \
        and all(r["D"] == 0 for r in off.values())
    # J3 提示行内容不变性：on 臂记账量面三行逐位同（A5：无势函数·门排序只用记账量）
    base = on["on|PL_ON"]["thermo"]
    j["J3_content_invariance"] = all(
        all(on[k]["thermo"][f] == base[f] for f in INVARIANT_KEYS) for k in on)
    # J4 确定性：全格两跑 digest 恒等
    j["J4_determinism"] = all(v["run2_digest_equal"] for v in cells.values())
    j["J0_value_absent"] = sum(len(v["missing"]) for v in cells.values()) == 0
    return j


def main():
    as_json = "--json" in sys.argv
    n_ops = int(sys.argv[sys.argv.index("--ops") + 1]) if "--ops" in sys.argv else 500
    seed = int(sys.argv[sys.argv.index("--seed") + 1]) if "--seed" in sys.argv else 20261220
    out_dir = sys.argv[sys.argv.index("--out") + 1] if "--out" in sys.argv else None
    wall_t0 = time.time()
    t0 = time.strftime("%Y-%m-%dT%H:%M:%S+08:00")
    pins0 = {p: sha16(p) for p in pinned_files()}
    ops = make_trace(n_ops, seed)
    cells, lines, meta = exercise(ops, seed, out_dir, wall_t0)
    pins1 = {p: sha16(p) for p in pinned_files()}
    drift = sorted(p for p in pins0 if pins0[p] != pins1[p])
    j = judge(cells)
    readings = {
        "window": "team-170 nl ablation (plugin on/off)", "t0": t0,
        "ops": n_ops, "seed": seed, "settle_every": SETTLE_EVERY,
        "prompt_lines": lines, "prompt_lines_meta": meta, "arms": list(ARMS),
        "cells": cells, "judge": j, "pins_pre": pins0, "pins_post": pins1,
        "pin_drift": drift, "wall_s": round(time.time() - wall_t0, 3),
        "budget_s": BUDGET_S,
    }
    digest = hashlib.sha256(json.dumps(cells, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()
    readings["cells_digest"] = digest[:16]
    readings["verdict"] = ("SELF-CONSISTENT" if all(j.values()) else "FAIL")
    if as_json:
        print(json.dumps(readings, ensure_ascii=False, indent=2))
    else:
        for k, v in cells.items():
            r = v["run1"]
            d_val = r.get("D") if r.get("D") is not None else r["thermo"]["D"]
            print("%-12s D=%s core=%s checks=%s epoch=%s reads=%s rows=%s chars=%s found=%s/%s digest=%s det=%s" % (
                k, d_val, r["conservation_core"], r["conservation_checks"], r["settle_epochs"],
                r["reads"], r["rows"], r["chars"], r["found"], r["specific"], v["digest"], v["run2_digest_equal"]))
        print("judge:", json.dumps(j))
        print("cells_digest=%s verdict=%s wall=%.3fs pin_drift=%s" % (digest[:16], readings["verdict"], readings["wall_s"], drift))
    if "--check" in sys.argv:
        with open(os.path.join(ROOT, "mocks", "nl_ablation_frozen.json"), encoding="utf-8") as f:
            frozen = json.load(f)
        ok = frozen["cells_digest"] == digest[:16] and all(j.values())
        print("nl_ablation --check: %s (frozen %s vs live %s)" % ("PASS" if ok else "DRIFT", frozen["cells_digest"], digest[:16]))
        return 0 if ok else 1
    if out_dir:
        os.makedirs(out_dir, exist_ok=True)
        with open(os.path.join(out_dir, "nl_ablation_readings.json"), "w", encoding="utf-8") as f:
            json.dump(readings, f, ensure_ascii=False, indent=2)
    # 判死线① 指纹漂移 → exit 9；③ 值面缺位 → exit 3；② 预算 → exit 2；判点未达 → exit 1
    if drift:
        return 9
    if not j["J0_value_absent"]:
        return 3
    if readings["wall_s"] > BUDGET_S:
        return 2
    return 0 if readings["verdict"] == "SELF-CONSISTENT" else 1


if __name__ == "__main__":
    sys.exit(main())
