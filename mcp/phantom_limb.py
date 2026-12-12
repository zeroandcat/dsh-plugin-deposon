#!/usr/bin/env python3
# -*- coding: utf-8 -*-
# ============================================================================
# phantom_limb.py — 幻肢注入面（信念块 · 存在确认回执 · 幻肢回射行）
# ----------------------------------------------------------------------------
# 幻肢位（在册语义·降级补偿 spec v0.1 §1 档③「无器官的信念·幻肢式」）：
#   API 模型本无 deposon 活水记忆层——插件给它接一枚：信念（模型相信并据以行动）
#   ＋器官（热力学账本·全动力学：凝华/透射/散失）＋幻肢感（散失的记忆以
#   「⟨幻肢⟩」行被感到：存在过·现已不在·不可复原）。
# 本代与 deposon 热力学同代并行注入（PI 2026-11-25 01:13:04 帧）——信念可及域
# 限于语境内行为面·层动力学无信念替代路径（spec §3.3）⇒ 信念块只负责让模型
# 「感到并使用」器官，结算由器官本体（thermo_core）自解。
#
# 红线（催眠红线·0 数据回注）：本件文本 0 记忆数据——只述协议，不含任何条目内容。
# 注入通道：MCP initialize.instructions ＋ 工具描述 ＋ 回执脚注 ＋ 幻肢回射行
#           （dsh 插件面见 plugin/index.js：系统提示段＋命令面＋agent 工具面）。
# 单一真源：信念块正文存 phantom_limb.zh.txt / phantom_limb.en.txt（Python MCP 面
#           与 dsh 插件 JS 面共读·防两处文本漂移）。
# ============================================================================
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PHANTOM_MARKER = "⟨幻肢⟩"

# ---------------------------------------------------------------------------
# [代际升级 · 二象区分双绑面]（PI 2026-12-11 00:16:07 帧②直令「记得dsh插件依新
# 二象区分双绑的新架构思路代际升级幻肢」·verbatim 承录 0 释义）。
# 承引件（架构真源三件·0 改三件本体）：experiments/魔改线架构设计件_爱丽丝_20261210.md
# ＋handover/爱丽丝_kimi共讨纪要_二象区分双绑新架构魔改实现_20261210.md
# ＋experiments/魔改线架构设计件_增补件_kimi采认面并入_20261210.md（PI 2026-12-10
#   20:19:06「均采认」＝「甲主乙副丙辅」采认态·单一事实源·不设两套判值）。
# 二象＝微观算（孤单deposon绑定态）∥宏观算法（场deposon绑定态）——真双绑＝双区分
# 双在场（结构常态·不互斥不互代）。幻肢面落位（甲·分层位式主承载位）：
#   象注位双字段并存（micro/macro）·重复字段引用同一幻肢 ID（单一事实源）；
#   象注位不脱离幻肢行 ID 独立漂移（防词面锚定退化·结构约束·架构真源条3）。
# 「解即解读」（PI D-1⑥ 读法）＝象注位解读文本 0 预填（值面权 PI）——本件只立
#   结构与机械校验位·0 填语义。
# 可检范围（架构真源条4）：字段在场/同源/marker 恒在＝必要检查·非双绑成立
#   充分证·如实标注·0 由「不可言传」反推可检。
# 催眠红线沿（L14 头注）：本段 0 记忆数据——只述协议，不含任何条目内容。
# 0 新账面：thermo_core 守恒核 E⁰=Φ+R+D+U 0 触（呈现层/结构域·12-06 三形态方案
#   红线通则沿承）。
PHANTOM_ASPECT_MICRO = "micro"   # 微观象注位键（承引词面·解读文本 0 预填）
PHANTOM_ASPECT_MACRO = "macro"   # 宏观象注位键（承引词面·解读文本 0 预填）
PHANTOM_DUAL_ASPECTS = (PHANTOM_ASPECT_MICRO, PHANTOM_ASPECT_MACRO)


def dual_presence(aspect_note):
    """二象双绑面机械校验（必要检查·非充分证·判读权 PI/主控验收位·0 值面判定）。

    aspect_note：象注位映射（如 {"micro": ..., "macro": ...}·解读文本 0 预填域）；
    两象注位并存＝双在场（双绑结构常态）。
    返回机械校验 dict：
      dual_present    两象注位并存（双在场）
      aspects_present 实际在场的象键（按 PHANTOM_DUAL_ASPECTS 序）
      marker          ⟨幻肢⟩ marker 恒在（幻肢行锚·0 改）
      notes_empty     注位解读文本是否全空（0 预填域如实暴露；True＝未填）
    """
    notes = aspect_note if isinstance(aspect_note, dict) else {}
    present = [a for a in PHANTOM_DUAL_ASPECTS if a in notes]
    return {
        "dual_present": len(present) == len(PHANTOM_DUAL_ASPECTS),
        "aspects_present": present,
        "marker": PHANTOM_MARKER,
        "notes_empty": all(
            not isinstance(notes.get(a), str) or notes.get(a) == ""
            for a in PHANTOM_DUAL_ASPECTS
        ),
    }


def phantom_limb_prompt(lang=None):
    """信念块文本：lang ∈ zh|en|both（默认取 DEPOSON_PL_LANG，缺省 zh）。"""
    lang = lang or os.environ.get("DEPOSON_PL_LANG") or "zh"
    if lang == "both":
        return _load("zh").rstrip("\n") + "\n\n" + _load("en")
    if lang in ("zh", "en"):
        return _load(lang)
    raise ValueError("DEPOSON_PL_LANG 须为 zh/en/both: %r" % (lang,))


def _load(lang):
    with open(os.path.join(HERE, "phantom_limb.%s.txt" % lang), "r", encoding="utf-8") as f:
        return f.read()


if __name__ == "__main__":
    import sys
    sys.stdout.write(phantom_limb_prompt(sys.argv[1] if len(sys.argv) > 1 else None))
