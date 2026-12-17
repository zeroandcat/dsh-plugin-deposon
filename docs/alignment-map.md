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
