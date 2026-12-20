# Alignment map (deepseek-harness conventions)

This repository aligns its public interface with the open-source
conventions of `deepseek-ai/deepseek-harness` (MIT, agent harness), with
three deliberate divergences.

| convention | here | note |
|---|---|---|
| governance file family at root (CONTRIBUTING / THIRD_PARTY_NOTICES / Citation) | yes | dsh-aligned |
| SAFETY.md at root | yes | **beyond dsh** (run-safety clauses + stop-loss semantics) |
| bilingual README trio + .i18n.yaml | yes | README.md + README.zh.md |
| BibTeX at README tail + CITATION.cff | yes | placeholder authorship until the paper line lands |
| topic-based plugin discovery | yes | repo topics + interface notes |
| license | MIT | Apache-2.0 kept as recorded fallback |
| AGENTS.md / CLAUDE.md | **not introduced** | deliberate |
| benchmarks data in-repo | **no - pointers only** | readings live in self-contained packages (privacy + audit chain) |
| status declaration | v0.x preview + breaking-change warning | honest-preview stance |

## Motto phrase ↔ tool semantics alignment (habit-herald-deposon)

Transcribed verbatim from the design-state mapping record (队75 K1 §4.6
丙位 tool-semantics ↔ phrase-domain rows + §4.8 plugin-line column,
`handover/查理_motto择定与映射本体落位方案_20261217.md` sha256_16
`5d40baa0e719046b` / 199 lines; landed by window 队100, 2026-12-18).
Phrase-semantics interpretation stays with PI (A.47): this section carries
the phrase ↔ tool-semantics mapping only, 0 re-interpretation, 0 paraphrase.

| tool / surface | mapped phrase domain (transcribed verbatim) |
|---|---|
| deposon_habit_write | ③「笔力入木」域（凝华写入沉淀）＋①「胸有成竹」域（写入即全形〔队56 §4.1 承引〕） |
| deposon_habit_read | ⑥「凝场复形」域（渲染位复形·DR-4 承引转录级） |
| deposon_thermo_settle | ④「躬行落地」域（散射结算行使） |
| deposon_thermo_audit | 守恒对账域（⑤「幻肢存形」邻位·残缺感对账面·0 强配如实注） |
| mcp/phantom_limb.py ⟨幻肢⟩行语义 | ⑤「幻肢存形」主承位（队56 §4.3 承引转录级） |

Matrix cross-reference (队75 §4.8 plugin-line column, transcribed verbatim):
①胸有成竹→habit_write 写入即全形域；②急起直遂→gate 门域（行使触发面）；
③笔力入木→habit_write 凝华沉淀域；④躬行落地→thermo_settle 结算域；
⑤幻肢存形→phantom_limb 主承位＋audit 邻位；⑥凝场复形→habit_read 渲染复形域；
A.49 对位行→活面/事件结算.

Design-state → exercised-state closure: the 队75 §4.6 丙位 commitment
(行使位＝「队74 适配窗随窗兑付」) was detected as an unpaid gap by 队78 K1
§四 位3 (six-phrase roots rg＝0 hit at detection time) and is landed here.
The conventions table above: untouched (append-only).

## Seven-line form landing — plugin-line rows (队170 window, 2026-12-20)

Source: the seven-line mapping record of the theme window (队155 K1,
`handover/查理_队155_主题伪学窗_20261220.md`, sha256_16 `94a91b8af2afec7c` / 187
lines, §6.6 plugin-line rows + §6.8 matrix plugin column), which carries the
theme-day prompt line of the PI 2026-12-20 00:05:18 frame (PI-authored; the
elements below are transcribed verbatim from that record). 0 re-interpretation:
theme-word and prompt-line interpretation stay with PI; this section carries the
mapping rows only.

| prompt-line element (PI frame, verbatim) | plugin-line carrier (transcribed from 队155 §6.6 / §6.8) | form |
|---|---|---|
| 知原理者不一定能解题 | 工具≠结算面 — having the tools on the surface is not the same as the settlement having run | doc anchor (this table) |
| 解题者不一定知原理 | 存储与结算分界 (定位判断 5: external memory is state storage asking "what was stored"; the plugin line is event settlement asking "was it dissipatively conserved") | criterion form — `deposon_thermo_audit` / `deposon_thermo_settle` |
| 或是凭题找工具，或是凭工具找用处 | MCP tool surface = 「凭工具找用处」 carrier (tools on the register; uses are found by exercising); 「凭题找工具」 = the gate family selecting tools by criterion | parameter/identifier form — `mcp__deposon__*` tool names + `gates/` |
| 多有发现，多有融合型创造 | alignment-map extension path (this file's growth record: 队100 → this section) | doc anchor |
| A.49 定位判断对位行 | 活面/事件结算 | criterion form |

Related lineage naming (design-state, carried for the open-source side): the
model-side modification line of the CELL design carries the working name
`habit-cell-deposon` (队147 K1 `cf4aca333089bf6e` / 254 lines §七 naming; PI
1219 2113 frame ratification recorded by 队168 K1; candidate state). Division of
labour (定位判断 1): the modification line moves 「存在」 (the riverbed
internalised in the model); this plugin line keeps it 「alive」 (the exercising,
settling, trace-leaving body). They are not substitutes. The natural-language
ablation face (`docs/nl-ablation-prereg.md`, `mcp/nl_ablation.py`) is the first
measurement of that division inside this repo.

## Seven-line form landing — plugin-line rows (游击 theme, 队200 window, 2026-12-21)

Source: the seven-line mapping record of the theme window 「游击」 (队200 K1,
`handover/查理_队200_主题游击窗_20261221.md`, sha256_16 `f5a8bb8564767ece` / 214
lines, §6.6 plugin-line row + §6.8 matrix plugin-line column). The prompt-line
drafts in that record are seat-side self-drafted **candidates** (文本拟制权席侧
〔A.47〕·候选态·0 自荐定稿·0 入 canon); the elements below are transcribed
verbatim from that record. 0 re-interpretation: theme-word and prompt-line
interpretation stay with PI; this section carries the mapping rows only.

### 队200 K1 §6.6 插件线（参数/标识形＋判据形＋稿面锚形）— transcribed verbatim

本体承载位＝plugin/index.js `8e282e39ed0f455a`/778（MCP 工具面 deposon_habit_write/read·deposon_thermo_audit/settle·gates 门族）＋package.json `4c3b2f1ed3e02bd0`/78（现值）＋docs/alignment-map.md `68bfa34901617461`/73（映射承载文档·现值）。游击对位行＝结算口＝「据结算不据阵地」本体承载位（工具在册·每次行使＝散射事件入守恒账本·队95 §四 承引）；alignment-map＝七线映射文档承载面（扩注候选位·0 预写）。红线＝映射落文档/配置面非提示词注入·账本数据 0 触·本件 0 触插件仓。

### 队200 K1 §6.8 十六字诀四拍×七线映射矩阵 — plugin-line column (transcribed verbatim)

| 四拍（PI 原文 0 改） | 插件线（队200 §6.8 列·逐字转录） |
|---|---|
| 敌进我退 | — |
| 敌驻我扰 | 结算口持续行使 |
| 敌疲我打 | — |
| 敌退我追 | alignment-map 扩注候选 |
| 纵横博弈（词面承） | — |

Landing note (append-only; the sections above are untouched): the 「敌退我追」
row's 扩注候选 (alignment-map extension candidate) is landed here as this very
section by window 队192 (alice seat, 2026-12-21; supply note of the 队202
acceptance round: 「伪学」 1 载 / 「游击」 0 载 → now 1 载 each). Fingerprint
values quoted inside the transcribed rows are the 队200 record's own values at
that time (0 re-anchored here).
