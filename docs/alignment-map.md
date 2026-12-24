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

<!-- plug362 addendum block start -->
### Provenance (队362 window, alice seat, 2026-12-24)

Append-only addendum to docs/alignment-map.md: the sections above are untouched. It lands three
pending plugin-line mapping families recorded in the 队246 register
(`handover/爱丽丝_插件线映射本体承载登记_队246_20261222.md`, sha256_16 `30c8219df738170d` / 80):
(A) the 队229 ruling-row block, verbatim; (B) the plugin-line row of the 队242 component;
(C) the ②「急起直遂」 doc-surface row. Phrase-semantics interpretation stays with PI (A.47):
this addendum carries mapping rows only, 0 re-interpretation. 0 runtime injection, 0 ledger data
touched. Fingerprint values quoted are the source records' own values (0 re-anchored here).

## Interpretation ruling landed — 伪学 / 游击 alignment rows (PI 2026-12-21 15:48 frame, 队229 window, 2026-12-21)

Source: PI frame of 2026-12-21 15:48:19 (item-by-item rulings on the 队204 end-of-chain
final-ruling list, section A), archived verbatim at
`handover/PI_帧存_20261221_1548_终裁单ABCD节逐位裁语帧.md`, sha256_16 `f19dbafaca6a5154` / 81.
Fulfilment record: 队229 window (查理 seat, 2026-12-21/22):
`handover/查理_主题释义定谳承录_伪学游击_20261221.md` (ruling record),
`handover/主题提示行组_组件_潜书五形并列纳入_查理_20261221.md` (prompt-line group
component), `handover/主题源文_潜书五形_全文_20261221.md` (full text, sha256_16
`57a852dc7ea1d56f` / 104). The sections above are untouched (append-only); the notes in
them that read "interpretation stay with PI" and "candidates … 0 自荐定稿" are superseded
in status only by this section.

| 位 | PI ruling (verbatim) | landed status (transcribed from the 队229 record) |
|---|---|---|
| A-1 伪学 释义 | 甲，假设的理论，ftfb | 甲读 adopted (拟真之学 — 不以原理直证为必经、以题—工具互寻路径行事而有产出之学); 乙读 / third reading archived, not deleted. The 伪学 prompt-line rows above (队155 §6.6 / §6.8) are unchanged: they are keyed to the PI prompt-line elements themselves, not to the seat-side readings. |
| A-2 游击 释义 | 冗余读法 | 甲读 (战法读) / 乙读 (存在形态读) / kimi third reading kept side by side; no single reading pinned. The 四拍×七线 rows above (队200 §6.8) are unchanged for the same reason. |
| A-2b 出处位 | 并列的，《潜书·五行》全文纳入提示，与其他提示并列；纵横家，博弈论，都是在原主题上超题额外衍生 | 《潜书·五形》 full text is now a parallel element of the theme prompt-line group (catalog title 「五形」; PI line keeps 「五行」 — variant spelling noted, PI text untouched). 纵横 / 博弈 are recorded as derivative of the original theme per the ruling; the sixteen-character maxim is not in the 五形 chapter (0 hits) and is attributed in the record to the 1929 Red Army guerrilla tactics principles. |
| A-2c 草稿采否 | 自择 | Seat-side finalised draft (recombination; draft 甲 as base): 「避实击虚，以小搏大。敌进我退，敌疲我打；乘惊得机，据结算不据阵地。」 — 「乘惊得机」 compresses 五形 「乘驚爲先」+「莫神于得機」; 「据结算不据阵地」 is the carrier phrase already transcribed in the 游击 section above (plugin-line carrier = the settlement gate). Drafts 乙 / 丙 archived, not deleted. Interpretation of the draft stays with PI. |

Plugin-line carrier for the finalised draft: unchanged — the settlement gate
(`deposon_thermo_audit` / `deposon_thermo_settle`, gates family) as the 「据结算不据阵地」
carrier; this section is a documentation anchor only (0 runtime injection, 0 ledger data
touched). Fingerprint values quoted are the records' own values at 队229 time (0 re-anchored).

## Addendum B — 「同尺量两账」 plugin-line row (队242 window record, appended by 队362 window, 2026-12-24)

Source: `handover/主题提示行组_组件_诡病_查理_20261221.md` §四, sha256_16 `9e019b2094190ab1` / 112 lines.
The 「诡病」 prompt-line finalised draft is recorded as ratified (line-status ledger: 「诡病」提示行定稿追认达（A-3 销记）).
The plugin-line row is transcribed verbatim:

| 新要素 | 七线承载位（形制） | 注 |
|---|---|
| 定稿行「同尺量两账」 | 插件线＝守恒账本同口径审计（deposon_thermo_audit/settle 工具面承引·队155/200 §6.6 沿）｜计划书线＝C.15 每轮贴出（账面公开同检） | 候选态·0 强配 |

Plugin-line carrier: `deposon_thermo_audit` / `deposon_thermo_settle` (the conservation ledger, same-caliber audit)
— the same tool face as the rows in the phrase ↔ tool-semantics section above; this section is a documentation
anchor only. The other seven rows of that section are keyed to other lines' carriers (theory / experiment /
plan / paper / watch) and are not transcribed here (0 forced fit, 0 cross-line migration).

## Addendum C — ②「急起直遂」 doc-surface row (队362 window, alice seat, 2026-12-24)

The ② phrase is carried in-repo in criterion form only (gates/ family, 13 files); its doc-surface row was
absent from the phrase ↔ tool-semantics section above (队246 register, residual item 丙). Row appended
(队75 §4.8 plugin-line column, transcribed):

| tool / surface | mapped phrase domain (transcribed verbatim) |
|---|---|
| gates/ 判据门族（13 件） | ②「急起直遂」域（gate 门域（行使触发面）·队75 §4.8 插件线列承引转录级） |

<!-- plug362 addendum block end -->
