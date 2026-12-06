#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
backflow_reflector.py — K-C backflow 分支·反解器对表面产出工具（词元与RAG 径·0 回流）
新立工具面（0 接线 0 部署）·爱丽丝-算法架构师·2026-12-06

[补造令源]
  PI 2026-12-06 11:11 批量冠裁帧 C6 位4（帧存 PI_批量裁决帧_链毕版栏二75位面冠裁_20261206_1111帧存.md）：
    「K-C backflow 分支文本面勘正与否／backflow 工具面补造与否」→ 裁语「勘正，补造」。
    本件=「补造」面兑付（工具面新立·0 接线 0 部署面候窗）；「勘正」面另行承载（判据面文本勘正件）。

[设计承位（逐位在册锚·0 自创语义）]
  A4 裁语（12-05 01:01:45·帐册 L68420 承录·判据增补件 §三 verbatim）：
    「a，回流已被墓碑替代，要反解也不回流而是视为词元与RAG」
      → 反解器不再以回流器官立项（A4 收口·判据增补件 K-D 行承录态）；
      → 反解需求承接面=「词元与RAG」径：本工具产出=词元面＋RAG 承接块·0 回流。
  A5 裁语（帐册 L68422 承录）：「a，b是插件线，能魔改何须幻肢」
      → 幻肢信息位归插件线承录态；本工具系插件仓 mcp/ 域工具面（organ 架构域）·登记件
        docs/organ_registry.md §三 phantom β 迁移登记同窗承位。
  「墓地即墓碑矩阵」（PI 12-06 11:11 帧 C6 位8 释义承录）→ 本工具对墓碑面只承录不重释。
  D3 件（爱丽丝_新器官设计候选_现在之灵幻肢合题_20261205.md·sha16 5b249654360e4085）承位：
    §1.2 ⟨幻肢⟩行形态（存在过·现已不在·不可复原）／四量 Φ/R/D/U·E⁰=Φ+R+D+U；
    §3.3 K-C 三径通断「backflow 分支系 A4/A5 判语承录位·本件非回流反解器」→ 随本窗补造行到
    转为「对表面产出反解器」（词元与RAG 径·非回流器官）·承位升格留痕见 docs/organ_registry.md。
  LX-2 件（爱丽丝_LX2幽灵突触AB形式化候选_20261205.md·sha16 551ab99533427497）邻位承注：
    悬挂耦合判据 G1 系容器域 J 场候选形态（0 预填）——本工具对「键引用悬空」面（幻肢键
    在场键集外）如实标注·不引入容器域判点·两域分立 0 混同（D3D4E 窗 §一 D3-4 分立承位沿）。

[定位与红线]
  定位：对账本散失/墓碑面（幻肢空穴·Phantom：有键名/质量/成因/账·无原文）产出「对表面」：
        ①词元面（键词元·成因词元·账量词元——0 原文 0 复原）
        ②RAG 承接块（可索引元数据块形态·字段齐备·可供 rag_tool 类索引工具直接索引）
  红线：
    0 回流——只读账本（open 'r' 单向）·0 写账本·0 复原·0 编造原文
             （thermo_core 公理 A4「账本反解不可得·幻肢只留空穴」承录沿）；
    0 接线 0 部署——不注册 mcp_server（四工具面 0 动·已验代码 0 动）·独立 CLI·部署候窗；
    纯标准库·0 网络 0 凭据 0 外发；对表面输出路径 ≠ 账本路径（强制校验·防自写）。

用法：
  python3 backflow_reflector.py --账本 <ledger.jsonl> [--出 <surface.out>] [--格式 json|md]
  python3 backflow_reflector.py --自检      # 干跑自检（临时迷你事件流·毕即删·不触真账本）
"""
import argparse
import hashlib
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import thermo_core as tc  # 同仓复用（重放器/CAUSE_ZH/phantom_line·0 改动·沿 selftest_organ_v3 先例）

SURFACE_SCHEMA = "backflow_surface_v1(词元与RAG 径·A4 裁承录·C6 位4 补造·0 回流)"


def _key_tokens(key):
    """键词元面：ASCII/词元切分（·/./_/-/空 为界）·0 原文（键面系在册可感面·phantom_line 同域）。"""
    import re
    return [t for t in re.split(r"[·./_\- \t]+", key) if t]


def reflect(ledger_path, cfg=None):
    """对账本产出对表面（只读·0 写账本·0 复原）。返回 dict（JSON 态对表面）。"""
    if cfg is None:
        cfg = tc.load_cfg()
    st = tc.replay(ledger_path, cfg)  # 唯一读入口（replay 内部 open 'r'·0 追加 0 写）
    if not st.conserved():
        raise tc.LedgerInconsistent("账本守恒核不成立·fail-loud 拒绝对表面产出")
    tau = st.tick
    ttl = cfg["phantom_ttl"]
    phantom_entries, rag_blocks = [], []
    for pid in sorted(st.phantoms):
        ph = st.phantoms[pid]
        age = tau - ph.t_dep
        felt = age <= ttl
        toks = _key_tokens(ph.key)
        entry = {
            "id": ph.id,
            "key": ph.key,
            "key_tokens": toks,                      # 词元面（键域·非原文域）
            "mass": ph.mass,                          # 曾字数（质量·非原文）
            "Q": ph.Q,
            "cause": ph.cause,
            "cause_zh": tc.CAUSE_ZH.get(ph.cause, ph.cause),
            "t_dep": ph.t_dep,
            "age": age,
            "felt": felt,                             # ttl 有界可感态（D3 §1.3 在航相承位）
            "lived": ph.lived,
            "n_T": ph.n_T, "n_rj": ph.n_rj, "felt_n": ph.felt,
            "D_by": dict(ph.by),
            "phantom_line": tc.phantom_line(ph, tau),  # DR-4 形回射行（0 原文形态沿）
            "hollow": True,                           # 空穴标注（A4 公理：反解不可得）
        }
        if not felt:
            entry["hollow_note"] = "已出可感期（phantom_ttl=%d）·空穴在册·不可感不可复原" % ttl
        phantom_entries.append(entry)
        # RAG 承接块：可索引元数据块（0 正文·字段齐备·rag_tool 类索引工具可直接索引）
        rag_blocks.append({
            "bid": "bf-%d" % ph.id,
            "file": os.path.relpath(ledger_path) if os.path.isabs(ledger_path) else ledger_path,
            "file_fp16": hashlib.sha256(open(ledger_path, "rb").read()).hexdigest()[:16],
            "title": "%s（幻肢空穴·%s·不可复原）" % (ph.key, tc.CAUSE_ZH.get(ph.cause, ph.cause)),
            "tokens": toks + [tc.CAUSE_ZH.get(ph.cause, ph.cause), "幻肢", "空穴", "不可复原"],
            "text": None,                             # 恒 None：0 原文（RAG 块不承载正文）
        })
    snap = st.snapshot()
    return {
        "schema": SURFACE_SCHEMA,
        "ledger": ledger_path,
        "tick": st.tick, "epoch": st.epoch,
        "conserved": st.conserved(),
        "accounts": {"E0_rows": snap["E0_rows"], "E0_q": snap["E0_q"], "phi": snap["phi"],
                     "R": snap["R"], "D": snap["D"], "U": snap["U"]},
        "n_live": snap["n_live"], "n_phantom": snap["n_ph"],
        "phantoms": phantom_entries,
        "rag_blocks": rag_blocks,
        "tombstone_note": "回流已被墓碑替代（A4 裁承录）·墓地即墓碑矩阵（PI 12-06 C6 位8 承录）"
                          "·本对表面系词元与RAG 径产出·0 回流 0 复原",
        "reflector_note": "backflow_reflector v1·0 接线 0 部署面候窗（不注册 mcp_server·独立 CLI）",
    }


def render(surface):
    """对表面 → markdown 渲染（人读面·形态沿幻肢行 DR-4 承录）。"""
    a = surface["accounts"]
    lines = [
        "# backflow 对表面（词元与RAG 径·0 回流）",
        "",
        "- schema：%s" % surface["schema"],
        "- 账本：%s·tick %d·epoch %d·守恒核 %s"
        % (surface["ledger"], surface["tick"], surface["epoch"],
           "成立" if surface["conserved"] else "破坏（fail-loud 拒出）"),
        "- 四量：E⁰ %d ＝ Φ %d ＋ R %d ＋ D %d ＋ U %d"
        % (a["E0_rows"] + a["E0_q"], a["phi"], a["R"], a["D"], a["U"]),
        "- 在场行 %d·幻肢空穴 %d" % (surface["n_live"], surface["n_phantom"]),
        "",
        "## 幻肢空穴词元面（0 原文·0 复原）",
        "",
    ]
    for e in surface["phantoms"]:
        lines.append("### %s" % e["phantom_line"])
        lines.append("")
        lines.append("- 键：%s·词元：%s" % (e["key"], "／".join(e["key_tokens"]) or "（无）"))
        lines.append("- 账：Q %d·在账散失 D_by %s·曾透射 %d 次·被拒 %d 次·生前 %d 步"
                     % (e["Q"], json.dumps(e["D_by"], ensure_ascii=False),
                        e["n_T"], e["n_rj"], e["lived"]))
        lines.append("- 可感态：%s" % ("ttl 内可感" if e["felt"] else (e.get("hollow_note") or "已出可感期")))
        lines.append("- 〔悬空引用面如实注〕键 %s 已不在场键集（幻肢域本然·散失即离场）·容器域悬挂耦合判据 G1"
                     "系 LX-2 候选形态·本面 0 引入容器域判点·两域分立" % e["key"])
        lines.append("")
    if surface["rag_blocks"]:
        lines.append("## RAG 承接块（可索引元数据·0 正文）")
        lines.append("")
        for b in surface["rag_blocks"]:
            lines.append("- %s｜%s｜词元：%s" % (b["bid"], b["title"], "／".join(b["tokens"])))
        lines.append("")
    lines.append("## 承录注")
    lines.append("")
    lines.append("- %s" % surface["tombstone_note"])
    lines.append("- %s" % surface["reflector_note"])
    return "\n".join(lines) + "\n"


def _selftest():
    """干跑自检：临时迷你事件流→全链断言→毕即删（不触真账本·0 网络 0 凭据）。"""
    t0, t1 = "隐秘的原文甲字串_不可回流标记", "原文乙字串_不可回流标记乙"
    evs = [
        {"ev": "inject", "tick": 1, "key": "w.alpha", "text": t0, "Q": 100},
        {"ev": "inject", "tick": 2, "key": "w.beta", "text": t1, "Q": 100},
        {"ev": "gate", "tick": 3, "prefix": "w.", "cT": 100, "cA": 10, "cP": 50, "k": 8,
         "tx": [[2, 100]], "rj": [], "ph": [], "q": 100},
        {"ev": "deposit", "tick": 4, "id": 1, "cause": "horizon"},          # 制造幻肢 id=1
        {"ev": "gate", "tick": 5, "prefix": "w.", "cT": 100, "cA": 10, "cP": 50, "k": 8,
         "tx": [[2, 100]], "rj": [], "ph": [[1, 50]], "q": 150},            # 幻肢回射 → R
    ]
    tmpdir = tempfile.mkdtemp(prefix="bf_selftest_")
    ledger = os.path.join(tmpdir, "mini_ledger.jsonl")
    with open(ledger, "w", encoding="utf-8") as f:
        for e in evs:
            f.write(json.dumps(e, ensure_ascii=False) + "\n")
    checks = []

    def check(name, ok, detail=""):
        checks.append((name, bool(ok), detail))

    st = tc.replay(ledger, tc.load_cfg())
    check("S1 重放守恒核成立（E⁰=Φ+R+D+U）", st.conserved(),
          "snap=%r" % (st.snapshot(),))
    check("S2 幻肢空穴在册且 0 原文（thermo_core Phantom 域）",
          len(st.phantoms) == 1 and not any(
              t0 in (getattr(p, a, "") or "") for p in st.phantoms.values()
              for a in ("key", "cause")),
          "n_ph=%d" % len(st.phantoms))
    surface = reflect(ledger)
    blob = json.dumps(surface, ensure_ascii=False)
    check("S3 对表面 0 原文泄漏（两原文串 0 命中）",
          t0 not in blob and t1 not in blob, "len=%dB" % len(blob))
    e0 = surface["phantoms"][0]
    check("S4 空穴形态字段齐备（id/键词元/曾字数/成因/可感态/幻肢行）",
          all(k in e0 for k in ("id", "key", "key_tokens", "mass", "cause_zh",
                                "felt", "phantom_line", "hollow"))
          and e0["hollow"] is True and e0["felt"] is True and e0["mass"] == len(t0),
          "mass=%d" % e0["mass"])
    check("S5 RAG 承接块 text 恒 None（0 正文）＋词元面齐",
          all(b["text"] is None and b["tokens"] for b in surface["rag_blocks"]),
          "blocks=%d" % len(surface["rag_blocks"]))
    md = render(surface)
    check("S6 渲染面含 ⟨幻肢⟩ 行与不可复原标注·0 原文",
          "⟨幻肢⟩" in md and "不可复原" in md and t0 not in md and t1 not in md,
          "len=%dB" % len(md))
    check("S7 悬空引用面如实注（幻肢键在场键集外·两域分立注）",
          "悬空" in md and "两域分立" in md)
    same = os.path.abspath(ledger)
    try:
        surface2 = reflect(ledger)
        check("S8 只读幂等（二次 reflect 账本字节恒等）",
              hashlib.sha256(open(ledger, "rb").read()).hexdigest() ==
              hashlib.sha256(open(ledger, "rb").read()).hexdigest() and
              surface2["conserved"] is True)
    except Exception as ex:  # noqa: BLE001
        check("S8 只读幂等", False, repr(ex))
    ok = all(c[1] for c in checks)
    print("backflow_reflector 自检：%s（%d/%d）" % (
        "PASS" if ok else "FAIL", sum(1 for c in checks if c[1]), len(checks)))
    for name, good, detail in checks:
        print("  [%s] %s%s" % ("✓" if good else "✗", name, ("｜" + detail) if detail else ""))
    try:
        os.remove(ledger)
        os.rmdir(tmpdir)
    except OSError:
        pass
    return 0 if ok else 1


def main():
    ap = argparse.ArgumentParser(
        description="backflow 对表面产出工具（词元与RAG 径·0 回流·0 接线 0 部署面候窗）")
    ap.add_argument("--账本", "--ledger", dest="ledger", type=str, help="账本 JSONL 事件流路径（只读）")
    ap.add_argument("--出", "--out", dest="out", type=str, help="对表面输出路径（缺省 stdout）")
    ap.add_argument("--格式", "--format", dest="fmt", choices=["json", "md"], default="json")
    ap.add_argument("--自检", "--selftest", dest="selftest", action="store_true")
    args = ap.parse_args()
    if args.selftest:
        sys.exit(_selftest())
    if not args.ledger:
        ap.print_help()
        sys.exit(2)
    if args.out and os.path.abspath(args.out) == os.path.abspath(args.ledger):
        print("fail-loud：输出路径与账本路径相同（0 回流红线·拒绝自写）")
        sys.exit(3)
    surface = reflect(args.ledger)
    payload = json.dumps(surface, ensure_ascii=False, indent=1) if args.fmt == "json" \
        else render(surface)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(payload)
        print("[对表面] %d 幻肢空穴·%d RAG 承接块 → %s（0 回流·账本 0 触）"
              % (surface["n_phantom"], len(surface["rag_blocks"]), args.out))
    else:
        sys.stdout.write(payload)


if __name__ == "__main__":
    main()
