# Changelog — dsh-plugin-deposon

Version source of truth: `package.json` (single source; MCP `clientInfo` and the
`plugin/update.mjs` tooling both read it). Each released version corresponds to
an annotated git tag; tag→commit peel anchors are listed per entry. Lineage
facts below are transcribed from the repository history and the project
ledger (0 fabrication; anchors computed before writing).

## 0.1.0-preview.18 (2026-12-21, **published 2026-12-21 17:41:41 +08:00, dist-tag `latest`** ([修正·队216 12-21 17:4x] this heading first said "published", then "candidate — npm publish NOT reached" after the EOTP stop ([修正] bullet below); the gate was cleared by PI (2026-12-21 12:31:22 frame) and the same tree `16c4e3b` was published in the team-216 re-entry window — see the [修正·队216] bullet at the end of this section); first real-host-verified build; team-209 window)

- **rc.4 Cordis inject adaptation ([适配] window 队209, alice seat)** — order
  source: 主控 队192 acceptance receipt §二–§四 (rc.4 real-host mount NOT
  reached: `cannot get property "commands" without inject`). Host facts
  (isolated Node v24.24.0, dsh 0.3.0-rc.4, isolated `DSH_HOME`, evidence
  `win_inject209` ev02): a Cordis service property (`ctx.commands` /
  `ctx.tools` / `ctx.systemPrompt` / `ctx.mcpManager`) resolves only inside a
  fiber that declares it; any other read throws. Mixin faces (`ctx.effect` /
  `ctx.on` / `ctx.inject`), `ctx.logger` and `ctx.get` need no inject.
- `plugin/index.js`: every service face now registers through
  `ctx.inject([name], (scoped) => …)` — the upstream optional-face form
  (`dsh-plan-mode`: `ctx.inject(["commands"], (commandCtx) => …)`;
  `dsh-mcp-client`: `ctx.inject(["systemPrompt"], …)`) — i.e. one child fiber
  per face (commands ×3: gate-check / belief / thermo-audit; tools;
  systemPrompt: section + context in one child; mcpManager). A child runs once
  its service is up and stays PENDING on a profile that does not carry it (no
  throw at mount; the face never activates there). The mcpManager child owns
  the manager's disposer through `scoped.effect(..., label)`; the handle's
  `thermo.mcp.unregister` / `hosted` became live getters (the registration
  lands after `apply` returns). The mount log now also lists the queued
  inject faces; each face logs on activation. Legacy bottom paths (`ctx.command`
  function-style face, `ctx.${key}.add/register` probe shapes) are kept for
  hosts **without** `ctx.inject` (pre-inject contract) and are unreachable on
  an rc.4 host; read chosen = keep (minimal diff, 0 behaviour change on old
  hosts; on rc.4 the child context throws on the undeclared legacy read and
  the path is never reached because `commands.register` exists).
- Hosts without `ctx.inject` keep the direct path unchanged (no behaviour
  change; the mock in `tests/test_plugin_load.mjs` carries `inject` so the
  strict contract is what runs in CI).
- `tests/test_plugin_load.mjs`: mock context synced to the rc.4 contract —
  strict `inject(deps, cb)`: the child context resolves exactly `deps` and
  throws the cordis access error on any other service read; labelled child
  effects recorded apart from the watcher's unlabelled disposer. 4 checks
  added (one child fiber per service face, each single-dep; face-activation
  logs; mcpManager disposer owned by its child fiber; child disposer idempotent
  + hosted state cleared). 0 checks deleted, 0 assertions loosened (the
  watcher disposer-count assertion stays exact at 1). 41 → 45 checks, all
  pass (node v24.24.0).
- **Regression (node v24.24.0, isolated prefix)**: plugin load smoke 45/45;
  `quickcheck` 17/17 ALL PASS; `tests/test_update_path.mjs` 16/16 ALL PASS
  (sandbox 4 items included); `npm pack` 88 files, 0 `pyc` (prepack strip
  removed 6 `__pycache__` entries); tarball size/shasum are recorded in the
  window receipt, not here (this file is part of the tarball).
- **Real-host load (dsh 0.3.0-rc.4, three profile tiers; observer plugin reads
  the live registries, evidence `win_inject209` ev04/ev05/ev08a/ev08b)**:
  `dsh plugin add` rc=0 and `--dump-config` composes the entry (installable +
  recognized). Boot mounts with **0 plugin error** on every tier:
  base (`dsh-base` + plugin) — commands ×3 registered, `deposon_gate_check`
  tool registered (`timeoutMs` 120000), system prompt section + context present;
  `headless` — same three faces live (the run then exits on the expected
  `MISSING_CREDENTIAL`, 0 model key by design); `web` — the three faces plus
  the **mcpManager face active**: the harness hosted `mcp/mcp_server.py`
  (`[condensate-field-mcp] up`) and the four `mcp__deposon__*` tools are
  visible in the harness tool registry. `mcpManager` is carried by the
  web-app bundle only (base/headless carry `mcp-resources`, not
  `dsh-mcp-manager`): on those tiers the face stays PENDING by design.
  `tui` is not a shipped rc.4 profile template (shipped: acp / web / headless
  / sdk / sdk-preset / sdk-minimal / cua-mcp); a custom `tui` profile
  initialises with `dsh-base` bundles only, so the base tier stands for it.
- **Ships the preview.17 candidate content** (natural-language ablation face,
  seven-line form landing, habit-cell-deposon lineage note, the update.mjs
  caret parser fix, the 「游击」 plugin-line mapping rows) — preview.17 was
  never published and is superseded by this entry; its section above stays
  verbatim as the writing-time record.
- Version bump per the single-source discipline (`package.json`
  `0.1.0-preview.17` → `0.1.0-preview.18`). Publish choice: a new number
  rather than reusing preview.17 — the first real-host-verified release gets
  its own tag→commit anchor and the documented preview.17 candidate identity
  is not rewritten. dist-tag `latest` per the repository convention
  (preview.16 was published as `latest`). Annotated tag
  `v0.1.0-preview.18` on the release commit (peel anchor recorded in the
  window receipt and the README lineage register).
- **[修正·队209 2026-12-21 11:26] npm publish NOT reached — EOTP.** Two
  attempts from the release commit (`ffd1f44`): (1) rc=1 on the npm 11 policy
  gate "You must specify a tag using --tag when publishing a prerelease
  version" (0 network, 0 auth face reached); (2) `npm publish --tag latest`
  rc=1 on `EOTP: This operation requires a one-time password` (npm opened the
  web-auth URL flow for the account; the frame-store npm token in use
  authenticates as `zeroandcat` — `npm whoami` rc=0 — but is not a 2FA-bypass
  automation token, unlike the 2026-12-09 publish token that carried
  preview.15/16 through). Registry state after the attempts: versions
  `0.0.0-stage / 0.1.0-preview.15 / 0.1.0-preview.16`, dist-tag
  `latest = 0.1.0-preview.16` (0 change, verified). Per the window rule
  "any unmet item = 0 publish, 0 tag, fail-loud": 0 publish, **0 tag**
  (`v0.1.0-preview.18` not created), version stays `0.1.0-preview.18`
  candidate in `package.json` (the real-host verification above stands on
  its own evidence). Clearing the gate is an account-holder action (complete
  the npm web OTP or issue a 2FA-bypass automation token in a new frame);
  the release is re-entered from there with the same commit + this CHANGELOG.
  Tarball facts of the attempted publish (npm notice): 88 files, 359.9 kB,
  shasum `13d8d8f0c8adc7b12acb57230c4abbeb346214ef`.
- **[修正·队216 2026-12-21 17:4x] published — gate cleared, same-tree re-entry.**
  Gate cleared by PI (2026-12-21 12:31:22 frame: new npm token bypasses 2FA;
  `npm whoami` rc=0 as `zeroandcat` on the first and only attempt). Published
  from the clean tree at `16c4e3b` (HEAD, 0 dirty file) with
  `npm publish --tag latest` (dist-tag `latest` = the repository convention
  carried from preview.16; npm 11 prerelease `--tag` policy): rc=0 at
  2026-12-21 17:41:41 +08:00. Registry facts re-computed before writing
  (`npm view`, 17:43:36–37 +08:00, after the registry propagation delay of
  ~1.5 min): versions `0.0.0-stage / 0.1.0-preview.15 / 0.1.0-preview.16 /
  0.1.0-preview.18`, dist-tag `latest = 0.1.0-preview.18`,
  `time.modified 2026-12-21T09:43:00.711Z`, dist.shasum
  `6d170b2605e2f7afb6bad707da076cbdb40e1c95`, dist.fileCount 88,
  dist.unpackedSize 1,080,761 B (identical to the publish output and the
  pre-publish dry-run; 0 pyc — prepack strip removed 6 `__pycache__` entries).
  Note: the tarball differs from the team-209 attempted tarball
  (`13d8d8f0…`, from `ffd1f44`) because this publish carried the
  `16c4e3b` README/README.zh [修正] wording; CHANGELOG is not in the
  `files` allow-list, so this bullet is not inside the tarball.
  Annotated tag `v0.1.0-preview.18` created on `16c4e3b` = the published tree
  (this docs commit comes after the tag, keeping the tag on the exact
  published tree). **Git push of the tag and of this commit: NOT reached** —
  the frame-store GitHub PAT (PI 1221 0002 frame, the only PAT form in the
  frame-store files, last verified push 2026-12-21 15:57) is rejected by
  GitHub with "Invalid username or token" at 17:43–17:45 (two carriers =
  same value; 0 retry after AUTHFAIL per discipline); npm registry facts
  above stand on their own. Clearing = PI issues a new PAT frame; the push
  (tag + this commit + the main-repo mirror) re-enters from there.
- **[修正·队235 2026-12-21 21:57] git push reached — the "PAT invalid" reading
  is void.** Team-235 carrier-correction window (alice seat): the team-216 push
  failure was caused by the credential carrier handing git an **empty password**
  (`printf` format defect; reproduced with a fake value on both team-216 carrier
  forms), not by PAT expiry. `api.github.com/user` probe with the same frame
  value (one attempt): HTTP 200. Corrected carrier = git-credential helper
  (`username=x-access-token` + `password=<env>` via a single `%s\n` format; an
  empty env fails loud; fake-value dry-check: password line non-empty).
  Pushed 2026-12-21 21:57:33 +08:00 (`--atomic`): `16c4e3b..e09c3b6 main -> main`
  + `[new tag] v0.1.0-preview.18` (peels to `16c4e3b` = the published tree);
  remote verified by `ls-remote` (remote main = `e09c3b6`, tag object
  `2e37f97a130ee54f`); the main-repo mirror `372278e..4fce232` was pushed at
  21:57:51. 0 code change; this docs commit follows the tag (the tag stays on
  the exact published tree). The team-216 request for a new PAT frame is
  withdrawn ([修正]).

## 0.1.0-preview.17 (2026-12-20, candidate — local commit + push to `main`; 0 npm publish, 0 tag)

- **Natural-language ablation face (plugin on/off)** — PI 2026-12-20 10:43:34
  frame (unit 9) verbatim: 「此外插件也可依近几天的新思路更新与自然语言消融验证」
  (the 「自然语言消融验证」 clause; team-170 window, alice seat).
  Pre-registration first: `docs/nl-ablation-prereg.md` (pinned before the first
  run; four pinned kill lines in the QMC2 formal-ring form: pinned-face
  fingerprint conservation / 600 s budget gate / value absence / exit-face
  registration; judge points J1 conservation core, J2 settlement alive, J3
  prompt-line content invariance, J4 determinism).
- `mcp/nl_ablation.py` (new): same deterministic 500-op trace × the same three
  natural-language prompt lines (`PL_ON` / `PL_IRR` / `PL_SHUF`, byte-identical
  copy `mocks/nl_ablation_prompt_lines.json` of the formal-ring pre-registration
  `prompt_lines.json`, sha256_16 `d67f11cf62235c5e`) × two arms — `off` (no
  plugin: pre-change append-only semantics, full prefix read-back, `D ≡ 0`,
  conservation core `ABSENT` by construction) and `on` (plugin: `thermo_core`
  ledger, gate + dissipation + self-settling) — each cell run twice. Pure CPU,
  0 network, 0 credentials, temporary ledgers discarded. Verdict in the window
  run: `SELF-CONSISTENT`, cells digest `15d1f59343c30a41`, wall ≈ 29 s.
  Readings package stays outside the repo (artifacts policy; pointer in the
  window receipt). Honest scope note: ledger-level content ablation; the
  model-in-the-loop arm (an LLM with the belief block on) is a registered
  condition, not run.
- `mocks/nl_ablation_frozen.json` (new) + `mcp/nl_ablation.py --check`: frozen
  regression face (digest drift → exit 1), wired into `scripts/quickcheck.mjs`
  (16 → 17 steps). `npm run nl:ablation` / `nl:ablation:check` script faces.
- **[修正] (self-diagnosis, append-only)**: the first run exposed a
  display-only defect in the runner's non-JSON print line (`on` cells printed
  `D=None`; the value lives under `thermo.D`). Fixed; cells digest reproduced
  identically (`15d1f59343c30a41`). Runner sha256_16 `8f12bb89704be850` →
  `a192730dd3e15191`; §7 of the pre-registration carries the note.
- **0 ledger-face changes**: `mcp/thermo_core.py` (`c6cca72307528988`),
  `mcp/mcp_server.py`, `plugin/index.js`, the belief block texts and all gate
  arithmetic are byte-untouched — this increment adds a measurement face, not an
  account face.
- **Adaptation gate (dsh release check, 2026-12-20)**: upstream `latest` =
  `0.3.0-rc.4` (npm dist-tag; tag `dsh-v0.3.0-rc.4`, master head `9e7a095`).
  Source-level audit against that head: `ctx.mcpManager.register(serverName,
  entry)` (stdio entry, `toolLoading`, `toolCallTimeoutMs`), `ToolDefinition`
  (`output.schema` + `output.render` + `execute(args, exec)` + `timeoutMs`),
  `CommandDefinition` (`name` / `description` / `handler` → `CommandResult`),
  `ctx.systemPrompt.section` / `.context` (`order` / `interpolate` /
  `required`), Standard-Schema `Config` (`~standard` v1) and `ctx.effect` are
  all present and unchanged in shape. `engines.dsh` `>=0.1.0 <0.4.0` covers
  `0.3.0-rc.4` under dsh's own evaluation (`semver.satisfies` with
  `includePrerelease: true`, `plugin-compatibility.ts`). Desk-level only: a
  real-host load on an rc.4 host was **not** exercised in this window (local
  node 24.21.0 is below the upstream `^24.22.3` engines line); publish stays
  withheld and is listed as a host condition.
- Version bump per the single-source discipline (`package.json`
  `0.1.0-preview.16` → `0.1.0-preview.17`).
- Push to `main` FF (0 force); 0 npm publish, 0 tag.
- **[修正·队192 实载核窗 2026-12-21]** `plugin/update.mjs` engines caret parser
  read `m[2]` (a stale capture index; the caret regex has one group), so the
  caret base parsed as `0.0.0` and every caret atom evaluated false — `apply`
  refused every node version, compliant ones included, under engines
  `^24.22.3 || >=26.13.1`. Fix: read `m[1]`; comparison atoms untouched.
  Cross-checked against npm's bundled `semver` (33 cases, 0 mismatch after the
  fix, 3 before). The team-170 「基线同败同因 = local node below engines」
  attribution is thereby corrected: the refusal was this parser bug (a compliant
  host would have been refused too). `tests/test_update_path.mjs` on node
  v24.24.0: 4 sandbox items fail before the fix → ALL PASS after.
- **[增注·队192 2026-12-21]** `docs/alignment-map.md` +31 lines (append-only):
  「游击」 theme plugin-line rows transcribed verbatim from the team-200 K1
  §6.6 / §6.8 (sha256_16 `f5a8bb8564767ece` / 214 lines; prompt-line drafts are
  seat-side candidates; interpretation stays with PI). 「伪学」 1 / 「游击」 0 → 1 / 1.
- **[rc.4 real-host load, 队192 2026-12-21 — NOT reached]** On a real dsh
  `0.3.0-rc.4` host (isolated Node v24.24.0, isolated `DSH_HOME`): `dsh plugin
  add <path>` rc=0 (installable) and `--dump-config` composes the entry + config
  (recognized), but booting the profile fails at mount: `apply` throws
  `cannot get property "commands" without inject` (`plugin/index.js` L235 via
  L691). rc.4 cordis requires services to be reached through an injected child
  fiber (`ctx.inject(['commands'], (c) => …)`) or a declared `inject`; the
  plugin's optional-access pattern (`ctx?.commands`) throws under the rc.4
  context proxy. A probe plugin on the same host confirmed the child-fiber
  pattern works for `commands` and `systemPrompt` (the base profile carries no
  `mcpManager` service). Publish stays withheld (0 publish, 0 tag); the inject
  adaptation is the next plugin-line step.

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

- **2026-12-18 release-closeout errata (plugin-line broken-chain audit & repair
  window, alice seat; append-only errata — the candidate-state statements above
  are kept verbatim and superseded point-by-point below)**:
  - **npm publish was exercised** on 2026-12-17 23:05:03 +08:00 (队74 插件线适配＋
    MCP 乙径迁移＋入仓 push 窗; publish rc=0, `dsh-plugin-deposon@0.1.0-preview.16`,
    dist-tag `latest`, public access; first attempt auto-refused for the prerelease
    tag, re-exercised with `--tag latest` per the 12-09 registry precedent).
    Authorization chain: PI 2026-12-17 09:18 frame §1.3-12 release-gate exercise
    (「升格权不在我，否则有漏，没适配新版本发版什么？」) under the A.33/A.47
    提交动作域; 主控验收追认达 (回执_主控_队74验收_20261217). Registry final state
    re-verified 2026-12-18 [computed]: versions = `0.0.0-stage` / `.15` / `.16`,
    dist-tags.latest = `.16`, engines node `^24.22.3 || >=26.13.1` +
    dsh `>=0.1.0 <0.4.0`, dist.shasum `513a2c7b15c7353ef1aa7627c61b6d18a6e8fb7f`.
  - **Release tag landed**: annotated tag `v0.1.0-preview.16` created 2026-12-18,
    anchored at `44879df` (source commit of the published tarball's source files;
    committed 2026-12-17 23:00:46 +08:00, publish 23:05:03) — closes the
    "each released version corresponds to an annotated git tag" discipline gap
    (tags had stopped at `v0.1.0-preview.15` while `.16` was already public).
  - **Published-tarball pyc-pollution face (detected 2026-12-18)**: the published
    tarball = the 83 source files of this repo tree + **33 `__pycache__/*.pyc`
    bytecode-cache files** swept in from the publish-time working tree
    (registry tarball sha1 `513a2c7b15c7353ef1aa7627c61b6d18a6e8fb7f` = 116
    files vs fresh pack of the `44879df` tree sha1
    `5dfc44912d268e44c7837d4827685c5d2be4c44a` = 83 files; file-list diff =
    exactly the 33 pyc entries [computed]). Functionally harmless bytecode
    caches, but the release is not reproducible from a clean tree. Same-version
    republish is impossible (registry immutability). Prevention fix landed:
    `scripts/strip_pyc.cjs` as the npm `prepack` guard + `package.json`
    `"prepack"` script entry (0 bump). Diagnostics recorded before the fix:
    (a) `.npmignore`/`.gitignore` patterns are NOT applied to the
    `package.json` "files" whitelist walk on npm 11.19.0 (planted pyc still
    packed with an .npmignore present — ignore-files are not a viable guard);
    (b) the prepack guard was mechanically verified effective before landing:
    with two pyc caches planted, `npm pack` strips them pre-tarball (packed
    output carries 0 real `.pyc`; the tree is cleaned as a side effect);
    (c) belt-and-suspenders verification face registered for any future
    publish: after `npm pack`, `tar -tzf <tgz> | grep -c '\.pyc$'` must be
    `0` (plus pack from a pyc-clean tree).
  - **Registry face registered**: `0.0.0-stage` (published 2026-12-09
    06:41:20 +08:00) exists on npm without a registration line in this repo —
    registered here (ledger face; registry entries are immutable).
  - **Repo closeout**: `main` fast-forward-merged onto the closeout tip
    (0 force, FF; precedent = the 2026-12-08 preview.15 closeout main-FF
    norm) so the published source face is reachable from `main`; the lineage
    register below gains the `.16` published row (earlier rows kept verbatim
    as candidate-era records).
  - **Install-face re-verification (队74 追认族⑤ desk half)**: fresh sandbox
    `npm install dsh-plugin-deposon@0.1.0-preview.16` from the registry on
    node v24.21.0 — install rc=0 (5 EBADENGINE warnings: desk node is below
    the declared engines `^24.22.3` install-gate floor; warnings only,
    engine-strict off, honest note) and `node
    node_modules/dsh-plugin-deposon/tests/test_plugin_load.mjs` = **rc=0,
    41/41 PASS** from the installed package (mock Cordis context, gate
    tool face via python3, ledger round trip incl. phantom limb). The
    real-host mcpManager runtime face stays machine-conditional (desk ABSENT).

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
