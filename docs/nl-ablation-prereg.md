# Pre-registration — natural-language ablation, plugin on/off (队170 window, 2026-12-20)

> Written **before** the first run of `mcp/nl_ablation.py` (pre-registration first, no
> in-round criteria edits). Order source: PI 2026-12-20 10:43:34 frame (unit 9),
> verbatim: 「***可以准备新版arxiv论文了，需要看看有无分词器漂移，此外插件也可依近几天的新思路更新与自然语言消融验证***」
> — this file carries the 「自然语言消融验证」 clause for the plugin line.
> Kill-line form follows the QMC2 formal-ring pre-registration (four pinned kill
> lines: pinned-face fingerprint conservation / budget gate / value absence /
> exit-face registration). Readings data never enters this repository (artifacts
> policy); the readings package lives in the project workspace and is pointed to
> from the window receipt.

## 1. Question

The same natural-language prompt line, driven through the **same** deterministic
operation trace, **with** the plugin (thermodynamic ledger: gate + dissipation +
self-settling) and **without** it (pre-change semantics: append-only, full prefix
read-back, no gate, no decay, `D ≡ 0`): what do the settlement / conservation
readings look like, and are the readings sensitive to the prompt-line *content*?

## 2. Pinned faces (fingerprint conservation, computed before writing)

| # | file | sha256_16 | role |
|---|---|---|---|
| 1 | `mcp/thermo_core.py` | `c6cca72307528988` | ledger body (pinned, 0 change) |
| 2 | `mcp/nl_ablation.py` | `8f12bb89704be850` | runner (pinned; `--check` regression face) |
| 3 | `mocks/nl_ablation_prompt_lines.json` | `d67f11cf62235c5e` | prompt-line source, byte-identical copy of the formal-ring pre-registration `prompt_lines.json` (队184 readings domain) |

Any drift of files 1–3 between the pre-run and post-run check → exit 9, stop, no
interpretive continuation.

## 3. Design (fixed)

- **Arms**: `off` (no plugin — pre-change semantics simulator) and `on` (plugin —
  `thermo_core.ThermoLedger`, default parameters `DEFAULTS`, settle every 40 ops,
  final non-close settlement).
- **Prompt lines** (verbatim, three variants): `PL_ON` / `PL_IRR` (irrelevant
  subject) / `PL_SHUF` (word-order shuffled). They become the habit entry text;
  keys, trace and seeds are identical across lines and arms.
- **Trace**: 500 ops, seed 20261220; 30 % writes (60 % new notes / 40 % hot-key
  rewrites), 35 % specific-key reads, 20 % broad reads, 15 % global reads.
- **Replicates**: every (arm × line) cell runs twice (fresh temporary ledger each
  time) → determinism digest comparison.
- **Venue**: local workspace CPU · 0 GPU · 0 boot · 0 network · 0 credentials ·
  temporary ledgers discarded after use. Model-in-the-loop behaviour (whether an
  LLM settles differently with the belief block on) is **not** exercised here —
  it needs a model host and is registered as a card/host condition, not run.

## 4. Kill lines (four, pinned — QMC2 formal-ring form)

1. **Pinned-face fingerprint conservation** — files of §2 hashed before and after
   the run; any drift = fail-loud (exit 9), 0 explanatory continuation.
2. **Budget gate** — wall clock over 600 s → stop (exit 2), readings archived.
3. **Value absence** — any required thermodynamic reading missing / `None` / `NaN`
   in an `on` cell → blocked (exit 3), 0 filling. The `off` arm's settlement face
   is `ABSENT` by construction (no conservation core exists there) — recorded as-is,
   not counted as absence.
4. **Exit-face registration** — cells digest registered as-is (two states:
   pass / fail); readings are written before the verdict is evaluated; verdict =
   `SELF-CONSISTENT` only if every judge point below holds.

## 5. Judge points (pre-registered; mechanical readout, verdict belongs to the
   acceptance seat)

- **J1 conservation core**: every `on` cell ends `SELF-CONSISTENT`, every
  post-operation conservation check passes (0 `LedgerInconsistent`), both runs.
- **J2 settlement alive**: every `on` cell has `D > 0` and ≥ 1 settlement epoch;
  every `off` cell has `D ≡ 0` (by construction).
- **J3 prompt-line content invariance**: under the `on` arm the accounting faces
  (`E0, phi, R, D, U, live_rows, phantoms, tick, epoch, n_reads, n_tx, n_rj,
  n_ph, util_A, util_U, util_T, util_R`) are identical across `PL_ON` / `PL_IRR`
  / `PL_SHUF`. Rationale (ledger axiom A5): no temperature, no potential function;
  the gate orders by accounting quantity only — text content must not leak into
  settlement. Rendered-character counts depend on text length and are reported but
  excluded from the invariant set.
- **J4 determinism**: all six cells reproduce byte-identical readings on the
  second run.

`--check` re-runs the design and compares the cells digest against
`mocks/nl_ablation_frozen.json` (drift → exit 1); it is wired into
`scripts/quickcheck.mjs` as a regression face.

## 6. Honesty notes

- This is a ledger-level ablation of natural-language *content*, run on CPU. It
  does not measure an LLM's behaviour with or without the plugin; that arm is
  listed as a condition, not claimed.
- The prompt lines are transcribed from the formal-ring pre-registration package;
  their own experimental meaning (队184 NL family, single-state seed × 50 probes,
  not n = 20) is not re-interpreted here.
- 0 meta-dialogue, 0 SOTA claim (target-SOTA wording 0 used).

## 7. [修正] after the first run (append-only; self-diagnosis)

- First run (2026-12-20 21:07 +08:00, rc=0, verdict `SELF-CONSISTENT`, cells
  digest `15d1f59343c30a41`) exposed a **display-only** defect in the runner's
  non-JSON print line: `on`-arm cells printed `D=None` because no top-level `D`
  key exists on that arm (the value lives under `thermo.D`). Cell computation,
  judge points and the cells digest are untouched — the re-run after the fix
  reproduces the same digest `15d1f59343c30a41` (equality verified).
- Runner sha256_16 `8f12bb89704be850` → `a192730dd3e15191` (table row 2
  superseded by this note; pinned-face check of §2 now pins the corrected runner).
  The first-run receipt is kept as-is in the window domain.
- Frozen regression face landed: `mocks/nl_ablation_frozen.json`
  (`cells_digest` `15d1f59343c30a41`); `mcp/nl_ablation.py --check` = PASS.
