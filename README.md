# dsh-plugin-deposon — deposon v6 face (habit-layer strategic upgrade carrier)

> **Overwrite note (PI-ordered exception)**: this README and [README.zh.md](README.zh.md)
> were overwritten in place by the three-repo README overwrite window (alice seat,
> algorithm architect, task `6b1e3cbb4e580315d8b97adc`) per the PI 2026-12-13 14:04:09
> order 「覆盖式更新三仓readme」 (append-only red line: "PI-ordered overwrite update
> excepted"). Pre-overwrite byte anchors = commit `c541f93` (this branch
> `alice/phantom-dualbind-20261212` pre-window tip): README.md sha256_16
> `736857d35a214bcf` (264 lines) / README.zh.md sha256_16 `2313dce42143a8f3` (127
> lines) [computed] — git history is the round ledger, nothing deleted,
> byte-recoverable. `package.json` version `0.1.0-preview.16` **0 bump**; **no other
> file in this repo is touched**; 0 push, 0 npm publish, 0 tag (project-owner reserved
> domain).

## 1. Project positioning — 「此即deposon v6」

PI 2026-12-13 14:04:09 frame verbatim (frame archive sha256_16 `b1ee3a0f89458e1f` [computed]):

> 「均采认追认确认，全线冗余与迭代，此即deposon v6，deposon v5同时合并推进，覆盖式更新三仓readme」

**deposon v6 = the program's current version verdict** (甲读承录; definition &
interpretation authority: the project owner; ratification batched to PI). v6 domain =
**habit-herald strategic upgrade + theory-line dynamics (理论线动基) + Ningzi worldview
container (凝子世界观容器) + line-wide memory→habit rename**, etc. This repo = a
**DeepSeek Harness (dsh) plugin**: a pre-registered experiment harness for probing LLM
**habit and selection behavior**, installable and usable from inside
[dsh](https://github.com/deepseek-ai/deepseek-harness) — and, as of the v6 verdict, the
**habit-layer strategic upgrade carrier** (`habit-herald-deposon`) at the
**preview.16 candidate** position. Frozen criteria, self-contained readings packages, a
dual-review evidence chain, and **Lean + Python dual implementations** of the gate
arithmetic remain the harness core.

## 2. Version lineage — deposon v5 merged forward (0 split)

v5 lineage face (甲读承录) = rev4.18 FREEZE v15 + 0.6B/4B experiment chains + v3 domain
+ four theme chains + the V5-exec repo domain; merged forward with v6 in one pipeline,
0 split; v5 heritage keeps current discipline; v6 domains stack on top (ratification
batched to PI; reversal right PI). Plugin lineage:

| Position | Baseline | Where |
|---|---|---|
| Published (stable) | tag `v0.1.0-preview.15` → npm face (`main` `7d8ecb1`, pushed 2026-12-08 FF; npm publish gated on PI one-line per C-5/C3) | the plugin repository |
| Development frontier (candidate) | `0.1.0-preview.16` candidate on branch `alice/phantom-dualbind-20261212`: `96a7a4b` (dual-aspect double-binding generational upgrade, preview.16 candidate) → `c541f93` (line-wide memory→habit word-face rename per PI 2026-12-13 10:39:06, 0 bump) → this README overwrite | local branch, **0 push 0 publish 0 tag** |

## 3. Line-wide methodology: redundancy & iteration (PI 2026-12-13 14:04:09 verdict)

- **Redundancy (冗余)** = multi-path mutual backup; fail-safe toward the conservative
  side. Harness-native instantiations: Lean 4 machine-checked mirrors cross-checked
  against the Python execution core per round; readings packages recomputable by a
  third party from the package alone (a number that cannot be recomputed is not a
  reading); negative controls must fail loud.
- **Iteration (迭代)** = small fast steps; per-window acceptance; candidate-window
  direct-enlistment carried. Harness-native instantiation: pre-registered frozen
  criteria before every run — no post-hoc calibration inside a round.

Line-wide standing methodology (governance surface §三.1-A25③; ratification batched
to PI; reversal right PI).

## 4. This repo's role — habit-layer strategic upgrade (preview.16 candidate)

- **Install (dsh plugin conventions)**:
  ```bash
  dsh plugin add https://github.com/zeroandcat/dsh-plugin-deposon   # from a running dsh agent / Web UI plugin manager
  dsh plugin add path:./dsh-plugin-deposon                          # or from a local clone (path: spec)
  ```
  Mounts as bundle entry `deposon` (`cordis.patch.yml`); agent-callable surfaces:
  `deposon_gate_check` / `/deposon-gate-check`, the living-water tools
  `deposon_habit_write` / `deposon_habit_read`, the self-settling
  `deposon_thermo_audit` (read-only) and `deposon_thermo_settle` (`close=true` =
  unit close-out), the phantom-limb belief block + counts-only brief on
  `ctx.systemPrompt`, and `/deposon-belief` / `/deposon-thermo-audit`. Config keys
  and `DEPOSON_*` env are additive-only; ledger data is never migrated in place
  (append-only; era separation by design, mismatch fail-louds).
- **Update / upgrade**: `node plugin/update.mjs selfcheck|plan|apply|rollback` under
  the four-pillar contract (version single-source = `package.json`; capped engines
  ranges; additive-only config; append-only ledger data never migrated; code-face
  rollback snapshots). Era handshake: MCP `initialize` self-reports `era` +
  `executorConfigDigest`.
- **Desk-level verification (no network beyond GitHub)**: `npm pack --dry-run`
  (packaging integrity), `git ls-remote` (reachability precheck), `node
  tests/test_plugin_load.mjs` (mock Cordis context, tool-schema parity, real ledger
  round trip incl. phantom limb), plus the gate self-tests
  (`python3 mcp/selftest_organ_v3.py`, `DEPOSON_EXECUTOR=0 python3
  mcp/selftest_mcp.py`) — window-exercised rc values are reported in the window
  receipt (organ_v3 / selftest domain).
- **Docs pointers**: [BENCHMARK.md](BENCHMARK.md) (gates & joint-readings disclosure) ·
  [SAFETY.md](SAFETY.md) (run-safety & stop-loss) · [CONTRIBUTING.md](CONTRIBUTING.md) ·
  [HANDOFF.md](HANDOFF.md) (point-in-time handoff, untouched) ·
  [docs/thermo-generation.md](docs/thermo-generation.md) · [docs/](docs/) (evidence
  rounds, specs, alignment map). Readings data never enters this repository (artifacts
  policy; `.gitignore`, `CONTRIBUTING.md`).
- **Superseded long-form prose**: the pre-overwrite mechanism narrative and the
  2026-12-08 alignment-baseline table are preserved verbatim in git history (anchor
  commit `c541f93`, byte-recoverable); the operational facts they carried (tool
  names, config keys, verification paths) are condensed above and unchanged in code.

## 5. Habit word-face final state (memory → habit)

PI 2026-12-13 10:39:06 frame verbatim (frame archive sha256_16 `871ff5edf1285aca` [computed]):

> 「全线升级，涉memory者均改名habit，含插件仓、插件包、计划书、readme、handoff等」

PI 2026-12-13 ≈10:14:35 strategic-upgrade frame verbatim excerpt (frame archive
sha256_16 `4e157909da91481b` [computed]): 「……改为habit-herald-deposon，记忆harness与插件烂大街了，我们要做习惯harness与插件而走一条与claw与hermes不同的，原生deposon-habit层思路而不只memory的窄域sota……」

Exercise note (first-reading self-exercise; ratification batched to PI): this repo's
word-face was renamed line-wide in commit `c541f93` (tools `deposon_habit_write` /
`deposon_habit_read`, `--habit-backend`, Habit store protocol, EN business words and
ZH 习惯 across docs/UI), with registered exemptions (torch third-party API names;
CHANGELOG historical lines verbatim); this README/README.zh.md overwrite is the
readme-face carrier for the rename order (PI 2026-12-13 14:04:09).

## 6. Discipline & methodology pointers

- **Six criteria** (PI 2026-12-07 standing): 大材小用 | 落到实处 | 与死同行
  (pre-registration · kill-lines) | FTFB | 物心回环 | 权责合一.
- **Preregistration / kill-lines**: gate definitions, thresholds, and failure paths
  are written down first; no public verdict claims until terminal review; negative
  results registered as-is (no gate tuning, no re-run to fill).
- **append-only exception note**: append-only by default; **PI-ordered overwrite
  update excepted** — this README pair rewrite is that exception exercised (PI
  2026-12-13 14:04:09); scope not extended beyond the three repo READMEs.
- **Rights surface**: git push / npm publish / tags = project-owner (PI) reserved
  domain; this window commits locally only (0 push, 0 publish, 0 tag).
- **Credentials**: none in-repo, ever; environment/secret-store only.
- **License**: MIT (Apache-2.0 kept as a recorded fallback option).

---

*This README was overwritten by the three-repo README overwrite window (alice seat,
2026-12-13), order source PI 1213 14:04:09 frame (`b1ee3a0f89458e1f` [computed]);
pre-overwrite anchors commit `c541f93` (README.md `736857d35a214bcf` /
README.zh.md `2313dce42143a8f3`); definition/interpretation/version-lineage final
authority: the project owner; ratification batched; reversal right PI.*
