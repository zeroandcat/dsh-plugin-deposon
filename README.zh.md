# dsh-plugin-deposon — deposon v6 面（habit 层战略升级承载位）

> **覆盖式更新注（PI 明令例外）**：本件与 [README.md](README.md) 由三仓README覆盖式更新窗（爱丽丝·算法架构师·task_id `6b1e3cbb4e580315d8b97adc`）按 PI 2026-12-13 14:04:09「覆盖式更新三仓readme」令覆盖式重写（append-only 红线「PI 明令覆盖式更新除外」行使径）。改前 byte 锚＝commit `c541f93`（本仓 `alice/phantom-dualbind-20261212` 窗前尖端）：README.md sha256_16 `736857d35a214bcf`（264 行）／README.zh.md sha256_16 `2313dce42143a8f3`（127 行）〔均实算〕——git 史即轮次账·0 删除语义·byte 级可回溯。`package.json` 版本 `0.1.0-preview.16` **0 bump**；**仓内其余文件 0 触**；0 push 0 npm publish 0 tag（项目所有者亲裁残余域）。

## 1. 项目定位（此即 deposon v6）

PI 2026-12-13 14:04:09 帧 verbatim（帧存件 sha256_16 `b1ee3a0f89458e1f`〔实算〕）：

> 「均采认追认确认，全线冗余与迭代，此即deposon v6，deposon v5同时合并推进，覆盖式更新三仓readme」

**deposon v6＝项目版本现态定性**（甲读承录·定性/释义终权 PI·追认攒批·翻案权 PI）。v6 域＝**habit-herald 战略升级＋理论线动基＋凝子世界观容器＋habit 全线改称**等 2026-12-13 新域。本仓＝**DeepSeek Harness（dsh）插件**：面向 LLM **习惯与选择行为** 的预注册实验 harness——可在 [dsh](https://github.com/deepseek-ai/deepseek-harness) 中安装与使用；按 v6 定性，本仓即 **habit 层战略升级承载位**（`habit-herald-deposon`）·现处 **preview.16 candidate** 位。判据冻结、读数包自含、双审证据链、门算术 **Lean + Python 双实现**仍为 harness 本核。

## 2. 版本谱系（deposon v5 同时合并推进·0 割裂）

v5 版本谱系面（甲读承录）＝rev4.18 FREEZE v15＋0.6B/4B 实验链＋v3 域＋四主题链＋V5-exec 仓域；与 v6 单管道合并推进 0 割裂——v5 遗产面沿现行纪律继续·v6 新域叠加（追认攒批·翻案权 PI）。插件谱系：

| 位 | 基线 | 位置 |
|---|---|---|
| 发布版（稳定） | tag `v0.1.0-preview.15` → npm 面（`main` `7d8ecb1`·2026-12-08 FF 推送；npm publish 门控候 PI 一行·C-5/C3 口径） | 插件仓 |
| 开发前沿（candidate） | `0.1.0-preview.16` candidate·分支 `alice/phantom-dualbind-20261212`：`96a7a4b`（幻肢双面双绑代际升级·preview.16 candidate）→ `c541f93`（全线 memory→habit 词面改名·PI 2026-12-13 10:39:06 令·0 bump）→ 本次 README 覆盖式重写 | 本地分支·**0 push 0 publish 0 tag** |

## 3. 全线方法论：冗余与迭代（PI 2026-12-13 14:04:09 定性令）

- **冗余**＝多径互备·失效安全向保守侧兜底。harness 内 instantiation：Lean 4 机证镜像与 Python 执行核逐轮交叉核对；读数包可由第三方从包内独立复算（不能从包内复算的数字不是读数）；负控必须 fail-loud。
- **迭代**＝小步快跑·逐窗验收·候补窗直编沿。harness 内 instantiation：判据先冻结后跑·轮内 0 事后校准。

全线常设方法论（项目治理面 §三.1-A25③ 升格位·追认攒批·翻案权 PI）。

## 4. 本仓角色（habit 层战略升级·preview.16 candidate）

- **安装（dsh 插件规范）**：
  ```bash
  dsh plugin add https://github.com/zeroandcat/dsh-plugin-deposon   # 在 dsh agent / Web UI 插件管理器中
  dsh plugin add path:./dsh-plugin-deposon                          # 或本地克隆（path: 形式）
  ```
  以 bundle entry `deposon` 挂载（`cordis.patch.yml`）；agent 可调用面：`deposon_gate_check` / `/deposon-gate-check`、活水工具 `deposon_habit_write` / `deposon_habit_read`、自解结算 `deposon_thermo_audit`（只读）与 `deposon_thermo_settle`（`close=true`＝单元终核）、幻肢信念块＋仅计数简报注入 `ctx.systemPrompt`、`/deposon-belief` / `/deposon-thermo-audit`。配置键与 `DEPOSON_*` env 跨版本只增不删；账本数据绝不适地迁移（append-only·时代分离是设计·不等即 fail-loud）。
- **更新与升级**：`node plugin/update.mjs selfcheck|plan|apply|rollback` 四支柱契约（版本单源＝`package.json`；engines 封顶；配置只增；账本数据 append-only 绝不迁移；代码面快照回滚）。era 握手：MCP `initialize` 自报 `era`＋`executorConfigDigest`。
- **案头验证（除 GitHub 外 0 网络）**：`npm pack --dry-run`（打包完整性）·`git ls-remote`（可达性前置检查）·`node tests/test_plugin_load.mjs`（mock Cordis context·schema 齐平·真实账本回环含幻肢）·门自检（`python3 mcp/selftest_organ_v3.py`·`DEPOSON_EXECUTOR=0 python3 mcp/selftest_mcp.py`）——窗内行使 rc 如实报于窗回执（organ_v3／selftest 域）。
- **文档指针**：[BENCHMARK.md](BENCHMARK.md)（门表与联合读数声明）·[SAFETY.md](SAFETY.md)（安全条款与止损）·[CONTRIBUTING.md](CONTRIBUTING.md)·[HANDOFF.md](HANDOFF.md)（时点交接·0 触）·[docs/thermo-generation.md](docs/thermo-generation.md)·[docs/](docs/)（证据轮指针与规范）。读数数据永不入仓（artifacts 政策·`.gitignore`/`CONTRIBUTING.md`）。
- **被覆盖长文注**：改前机制叙事与 2026-12-08 对齐基线表 verbatim 留 git 史（锚 commit `c541f93`·byte 级可回溯）；其所载操作事实（工具名/配置键/验证径）已上行凝缩于本节·代码面 0 变。

## 5. habit 终态词面（memory/记忆 → habit/习惯）

PI 2026-12-13 10:39:06 帧 verbatim（帧存件 sha256_16 `871ff5edf1285aca`〔实算〕）：

> 「全线升级，涉memory者均改名habit，含插件仓、插件包、计划书、readme、handoff等」

PI 2026-12-13 ≈10:14:35 战略升级帧 verbatim 承引（帧存件 sha256_16 `4e157909da91481b`〔实算〕）：「……改为habit-herald-deposon，记忆harness与插件烂大街了，我们要做习惯harness与插件而走一条与claw与hermes不同的，原生deposon-habit层思路而不只memory的窄域sota……」

行使注（甲读自择行使·追认攒批）：本仓词面已于 commit `c541f93` 全线改名（工具名 `deposon_habit_write`/`deposon_habit_read`·`--habit-backend`·协议词 Habit store protocol·英文业务词与中文「习惯」全链）·在册豁免位（torch 第三方 API 名；CHANGELOG 历史行 verbatim）；本 README/README.zh.md 覆盖式重写即改名令 readme 面行使载体（PI 2026-12-13 14:04:09 令）。

## 6. 纪律与方法论指针

- **六准则**（PI 2026-12-07 重申常设）：大材小用｜落到实处｜与死同行（预注册·判死线）｜FTFB（虚实回环·科幻自洽）｜物心回环｜权责合一。
- **预注册／判死线**：门定义/阈值/失败路径先写死再跑；终审前不做公开裁定声明；负结果按原样登记（0 调门·0 补跑）。
- **append-only 例外注**：常规 append-only·**PI 明令覆盖式更新除外**——本次 README 双件覆盖式重写即该例外行使径（PI 2026-12-13 14:04:09）·越域 0 擅扩。
- **权属面**：git push／npm publish／tag＝项目所有者（PI）亲裁残余域·本窗仅本地 commit。
- **凭据**：0 入仓·永然；仅环境变量/秘密存储。
- **许可**：MIT（Apache-2.0 备案在册）。

---

*本 README 由三仓README覆盖式更新窗（爱丽丝·算法架构师·2026-12-13）覆盖式重写·令源 PI 1213 14:04:09 帧（帧存 `b1ee3a0f89458e1f`〔实算〕）·改前锚 commit `c541f93`（README.md `736857d35a214bcf`／README.zh.md `2313dce42143a8f3`）·定性/释义/版本谱系终裁 PI·追认攒批·翻案权 PI。*
