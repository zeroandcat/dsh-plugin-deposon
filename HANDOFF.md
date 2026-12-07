# HANDOFF — point-in-time handoff (2026-12-08, E-7 taskbook re-referencing window)

**Purpose.** A cold-start handoff for any new session (human or agent). It is
overwritten in place per window; the round ledger is the git history. The
aligned baseline table lives in the "Status" section of `README.md`.

## 1. What changed in the last window (2026-12-08, five windows + E-7 re-referencing)

- **Governance.** Night-governance mode active per PI 2026-12-08 00:19:29
  frame: kimi+lean dual-review full proxy-ruling (act-then-report), all
  resources open incl. the 17068 GPU host, update&upgrade across the line.
  Machine window: three hosts on a new 2026-12-08 00:16 generation — 41995
  no-GPU (unreachable since 03:30, fail-loud reported), 17068 WITH RTX 4090
  24564 MiB, A-host 38845 no-GPU; A-3 constraint = only two hosts may be
  booted no-GPU at a time (41995 up implies 17068 down); B host retired (A-5).
- **Three-repo push + plugin closeout window (v530, alice-seat).** Pushed FF
  0-force: public repo `rev5` `5e87321` (uc1 seven-piece, arXiv v2 candidate),
  exec repo `alice` `75f47d5` + `charlie` `a7339b2`, plugin repo `main`
  `7d8ecb1` (= c6-eng-20261206 merge + the preview.15 docs+version bump, this
  repository's current HEAD). Tag `v0.1.0-preview.15` (`ca4ac0ec`) stamped
  locally, NOT pushed (C3 public-face gate); npm publish gated on PI one-line
  per C-5 (credential pending). Packaging face: clean-91 tarball
  `c27a66319b494b4d` (0 pyc, tar↔git 91/91 identical).
- **uc1 exercise window (v534, charlie-seat).** `uc2.tex` `7c49114af9bdd2ba`
  landed on the public `rev5` branch as the arXiv v2 version candidate; the
  arXiv v2 submission action itself is fail-loud pending credentials (three
  submission routes carried to PI).
- **rag six-slot remainder window (v536, alice-seat).** `rag_current.json`
  example-number 91 (pointer `21dde9fabe6685c9`); experiment-corpus index
  re-anchored 103→118 files; memory-tree v2 candidate
  `4c62f246ae1924fa` pending the swap window; c6-eng merge-lineage rag-face
  consistency checked (0 broken reference; npm face unchanged, C-5 gate).
- **S234 remainder + audit_ledgers deletion window (v537, bob-seat).** S-2/
  S-3/S-4 exit ratifications registered; `audit_ledgers/` 120 files deleted
  after full verification (tar retained `561d6135`); the gpt-half question
  window queued as a follow-up task.
- **E-7 taskbook re-referencing window (this commit, alice-seat).** Three-repo
  README/handoff current-state refresh (night mode / machine window / pipeline
  sequence carried); E-5 archived-return-frozen nine-file group registered
  trace-only (0 delete, revival only via PI reversal); two taskbook citation
  errata registered; D-6 snapshot R12 errata linkage note appended on the
  shared side.
- **Manuscript.** rev4.18 FREEZE v14 remains the frozen plan anchor; the
  active manuscript line is rev5→uc1 on the public repo branch `rev5` (v2
  candidate); the r1 plan remaster `3b8be2d3e0b3ddda` stays the
  plan-of-record base (r1-v2 draft archived per PI 2026-12-07 14:46:26 frame).

## 2. Open items (decisions pending — no action without an order)

1. **npm publish**: gated on PI one-line (C-5 credential-pending / C3
   public-face report) — the publish action itself awaits the credential
   frame; git remote face is public-reachable (pushed by v530).
2. **Tag push + release face**: tag `v0.1.0-preview.15` (`ca4ac0ec`) stamped
   locally only; push/release awaits the three-repo push window with the
   public-face report before publish (C3).
3. **arXiv v2 submission** (manuscript line): three routes carried to PI
   (PI self-submits / credential frame / authorized proxy submission).
4. **Merging the manuscript branch into `main`** of the public repository:
   unrelated histories, three root-file conflicts, editorial decision
   pending (unchanged).
5. **Pipeline current sequence** (controller register, 2026-12-08 04:5x):
   7 tasks — E-7 done → memory-tree v2 swap → gpt-half question window →
   SXC2 (due 12-31) → AB1 (blocked on host-1) → scaffold (blocked) → FTFB
   (tail, baseline-gated). Three sentinels up (patrol next 09:33 / theme
   09:03 / V2 flag hourly). Judgment / ratification / public-face / power /
   reboot rights all reserved to PI.

## 3. How to verify the baseline offline

Fetch the release tag or the development frontier — from the plugin repository
or from a bundle — and check the pinned sha256 values listed in `README.md` →
Status. Readings data never enters this repository (artifacts policy).

## 4. Plugin surface state (2026-12-08 E-7 re-referencing register)

| 位 | 值 |
|---|---|
| 仓址 | `github.com/zeroandcat/dsh-plugin-deposon` |
| main | `7d8ecb1`（＝origin/main·c6-eng-20261206 合流＋preview.15 docs+version bump·2026-12-08 三仓推送窗 FF 0 force 推上） |
| tag | `v0.1.0-preview.15` → `ca4ac0ec`（**本地已打未推**·C3 公网面门控候推送窗）；`v0.1.0-preview.14` → `3c790d3c16f7fa80`（B 案 `535b433`·已推）沿革；`v0.1.0-preview.12` → `dd441be`（tag 对象 `6d66e6ec678f7baf`·P481 C3 甲）沿革 |
| 版本源 | `package.json` `0.1.0-preview.15`（唯一版本源·MCP clientInfo 与升级工具均读它·7d8ecb1 bump·本窗 0 再 bump——E-7 系纯 docs 窗） |
| c6-eng 合流 | 分支 `c6-eng-20261206` FF 合流至 main 2026-12-08（PI D-1 均甲授权）：`docs/organ_registry.md` 器官登记 `8ede5a6`＋`mcp/backflow_reflector.py` K-C 反解器对表面工具 `6ea7853`（0 回流·A4 公理）；c6-eng 尖 `6ea7853` 系 main 祖先·v536 rag 面一致性核过（引用面 0 断链） |
| 打包面 | clean-91 tgz `c27a66319b494b4d`（0 pyc·tar↔git 91/91 逐位恒等·v530 主控全量复算）；对照版 102 件/21 pyc 系历史打包件如实注 |
| npm | C-5 门控维持（凭据缺位 ENEEDAUTH 沿册·publish 候 PI 一行/npm token 帧） |
| preview.12 主件 | `plugin/update.mjs`（selfcheck/plan/apply/rollback·四支柱）＋ `tests/test_update_path.mjs`（16/16）沿册 |
| I-3 era 握手 | MCP `initialize` 自报 `era`（executor｜preview.10）＋`executorConfigDigest`·驱动器/自测件声明期望·不等 fail-loud（防臂串线）沿册 |
| I-4 依赖探测 | 执行器 lazy import——E-off 面 0 第三方依赖；执行器态缺 cryptography ⇒ stderr 明示＋exit 3（不静默降级）沿册 |
| 自检矩阵 | quickcheck 16/16 · organ 自测 82/82 · 驱动器自检 19/19（T00 拆 T00a/b） · plugin load 全过 · update 路径 16/16 · selftest_mcp E-off 30/30 沿册（c6-eng 合流后 rag 面一致性核过·v536） |
| 重钉链 | selftest_organ_v3 仓现件 `4a0a51bb4dcce893`；deepen_r33 `335082d86437`；selftest_p3_driver `01a11e290d74db79`；点火面钉定副本 `62cb86c40a80` 全程 0 动（沿册） |
| w5 伴件 | `harness/DeposonThermoReconW.lean`（sha12 `daf39e5e3cab`·0 改沿册） |
| 治理态 | 夜模式（kimi+lean 双审全代裁·先斩后奏·资源全开放含 17068 有卡·update&upgrade）＋机窗现态（三机 00:16 新代际·A-3 仅两机可无卡开约束·B 机已退租）——详 §1 Governance；E-5 挂废九件组 trace-only 归档（0 删·复活唯 PI 翻案径） |
