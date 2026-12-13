# Changelog — dsh-plugin-deposon

Version source of truth: `package.json` (single source; MCP `clientInfo` and the
`plugin/update.mjs` tooling both read it). Each released version corresponds to
an annotated git tag; tag→commit peel anchors are listed per entry. Lineage
facts below are transcribed from the repository history and the project
ledger (0 fabrication; anchors computed before writing).

## 0.1.0-preview.16 (2026-12-12, candidate — local commit only, push/publish await PI)

- **Phantom-limb generational upgrade per the dual-aspect (micro/macro)
  double-binding architecture** (PI 2026-12-11 00:16:07 frame-2 direct
  order, verbatim: 「记得dsh插件依新二象区分双绑的新架构思路代际升级幻肢」).
  Architectural truth-source trio transcribed, not modified: the
  architecture design doc + the kimi co-discussion memo + the adopted-surface
  addendum (PI 2026-12-10 20:19:06 「均采认」 = primary-layered-slot /
  secondary-criteria-slot / auxiliary-index-slot, single source of truth,
  no two verdict faces).
- `mcp/phantom_limb.py`: dual-aspect structure slot appended
  (`PHANTOM_DUAL_ASPECTS = ("micro", "macro")` — word-face transcribed from
  the architecture trio: micro = solitary-deposon binding state, macro =
  field-deposon binding state; interpretation text 0 pre-filled, value face
  is PI's) + `dual_presence()` mechanical check (necessary checks, not
  sufficient evidence — dual presence / marker anchor / notes-empty
  exposure; aspect notes may not drift off the phantom-limb ID —
  anti-word-face-anchor-degeneracy structural constraint).
  `PHANTOM_MARKER` and `phantom_limb_prompt` untouched.
- `mcp/phantom_limb.zh.txt` / `mcp/phantom_limb.en.txt`: belief-block
  incremental section (dual-aspect double binding protocol line; append-only,
  the existing seven lines byte-untouched; zh/en bilingual sync per the
  single-text-source discipline; 0 memory data — protocol only, hypnosis
  red line carried).
- `mcp/selftest_organ_v3.py`: new D22 section (bilingual incremental
  presence / existing-lines byte-untouched / dual-aspect constants invariant
  / `dual_presence` mechanics incl. notes-empty exposure). 82/82 → 87/87.
- Version bump per the single-source discipline
  (`package.json` 0.1.0-preview.15 → 0.1.0-preview.16; `PKG_VERSION`
  readers carry it — drift = lie). `mcp_server.py` `SERVER_VERSION` 2.0.0
  untouched (server protocol generation is a separate face; file untouched).
- **0 ledger-face changes**: `thermo_core.py` untouched (conservation core
  E⁰=Φ+R+D+U untouched; 0 new account face, per the 2026-12-06 phantom
  three-form design red-line rules); `plugin/index.js` untouched (single
  text source co-read auto-carries the incremental section);
  `mcp/mcp_server.py` untouched.
- Local commit only on the seat branch `alice/phantom-dualbind-20261212`;
  `main` untouched; **0 push 0 npm publish** (commit action / publish are
  the PI residual domain, A.4 — await the PI one-line order).
- **Global word-face rename memory→habit (2026-12-13 increment, same
  candidate version — 0 bump, 0 publish)** per PI 2026-12-13 10:39:06 frame
  「全线升级，涉memory者均改名habit，含插件仓、插件包、计划书、readme、handoff等」:
  tool surface `deposon_memory_write/read` → `deposon_habit_write/read`
  (server TOOL_* constants, plugin THERMO_TOOLS mirror + usage, CI workflow
  inline calls, all self-tests/crosschecks/demos/live-round callers, all
  README/README.zh/mcp README/docs/HANDOFF/BENCHMARK/cordis.patch.yml
  mentions); CLI/schema key `--memory-backend`/`memory_backend` →
  `--habit-backend`/`habit_backend` in `harness/deepen_r33.py` +
  `harness/selftest_p3_driver.py` (in-repo emit/read loop stays closed);
  prompt protocol word-face `Memory store protocol` → `Habit store
  protocol`; Chinese business word-face 记忆→习惯 across mcp/plugin/harness/
  tests/docs (incl. user-visible phantom-limb lines 该记忆已散失→该习惯已散失,
  活水记忆→活水习惯, belief-block zh/en text and their self-test assertions
  kept in lockstep). **Exempt, reported for PI ruling (word-face boundary):
  `torch.OutOfMemoryError` / `torch.cuda.reset_peak_memory_stats()` /
  `torch.cuda.max_memory_allocated()` (third-party API, renaming breaks
  code); historical CHANGELOG entries above this line left verbatim
  (append-only); `mem`-abbreviated identifiers (MEM_HDR, MEM_BATCH,
  rng_mem, mem_batch_*) carry no full word `memory` — expansion candidate;
  out-of-repo reading packages already produced under the old
  `memory_backend` key are historical evidence (untouched) — cross-repo
  key-mapping note for the validator face.** Version stays
  `0.1.0-preview.16` candidate; local commit only on the seat branch;
  0 push 0 npm publish 0 tag (PI residual domain, A.4).

## 0.1.0-preview.15 (2026-12-08)

- Tag: `v0.1.0-preview.15` (annotated tag object `ca4ac0eca36babb3` → peel
  `7d8ecb1`). GitHub release id `474206761` (prerelease=true).
- **c6-eng-20261206 merge-lineage** (FF, three commits): `8ede5a6` organ
  registry (`docs/organ_registry.md`, C6/D3/D4/E-3/E-5 registration face),
  `6ea7853` `mcp/backflow_reflector.py` (K-C backflow branch-resolver
  surface-facing output tool; word-token and RAG routes; **0 backflow** by
  design), `7d8ecb1` docs+version bump.
- `HANDOFF.md` overwritten in place (E-7 re-referencing window, HEAD
  `ed8b27b` = docs-only above the tag; 0 code delta).
- Packaging face: clean-91 tarball (91 git-tracked files, 0 pycache,
  tar↔git-tree 91/91 byte-identical; sha16 `c27a66319b494b4d`).
- **Ablation face (2026-12-09 dual-review window)**: local-closable machine
  ablation verification green — M1 gate/equivalence chain 18/18 on two
  checkouts (main `ed8b27b` and tag-anchored `7d8ecb1`); M2 ablation switch
  two-arm differential (E-on executor ciphertext ledger vs E-off preview.10
  plaintext ledger; era anti-crosstalk fail-loud both directions; content-face
  probe-only differential, address-face `key` is plaintext by design with
  AAD=key); M3 CLI matrix 13/13 across both faces + `selftest_p3_driver` 19
  items = 18 PASS / 0 FAIL / 1 SKIP on both faces (T00a pinned fingerprints
  all hit); M4 g6f P0 mock gate 11 items all PASS, launch-ready.
- **Lineage note (topology, transcribed per prior-window precedent)**: the
  `--train-steps` short-chain argument (G4-A) is carried on the B-line
  packaging base (tag `v0.1.0-preview.14` → `535b433`); the main line
  (preview.13 → preview.15) does **not** carry it (argparse unrecognized,
  rc=2, machine-verified). This is a branch-topology fact, not a regression:
  mcp core files are blob-identical across the two generations.
- npm registry publication remains gated (C-5: npm credential pending; no
  circumvention). Public reachability is via the GitHub repository and
  release face.

## 0.1.0-preview.14 (2026-11-29, B-line packaging base)

- Tag: `v0.1.0-preview.14` (tag object `3c790d3c16f7fa80` → peel `535b433`,
  branch `b/organ-v311-preview11` tip; pushed).
- P490 four-anchor clearance (docs-only) on the B-line packaging base
  confirmed by PI (F①, 2026-11-30 batch frame): packaging-validity
  established; the clean-81 tarball (sha16 `c76e657863a95e74`, 81/81
  blob-identical) and the PI-confirmed archive (`006e2d7c18bc4fc3`) are the
  registered artifacts.
- Carries the G4-A `--train-steps` short-chain face (per PI 2026-11-27
  ruling implementation; machine-verified matrix: mutual-exclusion rc=4,
  range [1,1000] rc=4, legal values pass to the next fail-loud gate
  `--horizon`).
- Dual-review closeout on this base: lean mechanical face + kimi
  re-review (attempt-1 pass, verdict "support plan B") — C1 kimi make-up
  audit completed 2026-11-29.

## 0.1.0-preview.13 (2026-12-06, main line)

- Tag: `v0.1.0-preview.13` → peel `e8fe2818`.
- `harness/EtaAlphaMap.lean`: machine-checked (eta, alpha) → (c_T, c_A)
  gate-price map structure (P48x item-3 Lean verification).
- Version bump 0.1.0-preview.11 → 0.1.0-preview.13 recorded at `368cc7d`
  (preview.12 was tagged without a package.json bump; registry note in
  HANDOFF; skip-numbering precedent followed).

## 0.1.0-preview.12 (main line)

- Tag: `v0.1.0-preview.12` → peel `dd441be6` (tag object `6d66e6ec678f7baf`).
- `plugin/update.mjs` four-pillar update path (selfcheck / plan / apply /
  rollback) + `tests/test_update_path.mjs` (16/16); Docker runtime-image
  face (GHCR publication route on the b-branch `docker/**` trigger);
  lazy-import fix for the preview.11 defect (cryptography hard-dependency
  leakage into the E-off face — fail-loud exit 3 instead of import death).

## Era naming note

`preview.10` and `executor` are **ledger-era names** (account-book
generations selected by the `DEPOSON_EXECUTOR` switch), orthogonal to the
package version numbers above. The E-off arm intentionally re-creates the
preview.10 plaintext-ledger era for ablation experiments; era anti-crosstalk
is fail-loud in both directions (machine-verified per release).

## Verification face per release (registered)

All released versions pass the local gate battery: 18-step gate/equivalence
chain (incl. `selftest_organ_v3` 82/82, `test_plugin_load` 34 checks,
`test_update_path` four-pillar sandbox loop, `lean_axiom_audit` static 5/5
CI-parity), ablation two-arm differential with era anti-crosstalk, CLI
matrix, `selftest_p3_driver` 19 items (18/0/1), and the g6f P0 mock gate
(11 items, 0 API). Known non-blocking registered nit: the P0 gate trailer
prints "(11/7)" (literal denominator vs 11 actual keys; counting-method
note carried since 2026-11-30).
