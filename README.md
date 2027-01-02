# dsh-legal-clause

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · 轴1 执行隔离：Plugin Local-Only（插件零外联） · 轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（非 `E2E-Airgapped` 自证，取决于宿主机模型端点）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**7,107**（2026-10-31 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-legal-clause)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

![dsh-legal-clause 工具结果卡片截图](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## 简介

`dsh-legal-clause` 是面向 DeepSeek Harness 的本地合同条款树解析与 Playbook 覆盖检查插件。它把纯文本合同按编号行（`1.`、`1.2`、`1)`）拆成结构化条款树，映射到内置 12 项关键条款 Playbook（或自定义版本化 Playbook），定位缺失条款、未归类条款（`unresolved`）与编号完整性问题，并将结果保存在本地 `legal_clause` 存储域及可验证的 JSON 导出文件中。

## 快速上手

1. 安装插件：

```sh
dsh plugin --profile web add dsh-legal-clause
```

### 装完后第一句试试

> 我有一份 10 条的保密协议文本，帮我拆成条款树，看看 12 项关键条款缺哪几项。

*(自带样例路径：`samples/quickstart/input/synthetic-nda-2026.txt`，零准备直接可测)*


2. 最小配置（`cordis.patch.yml`，依赖宿主 `tools` 与 `storageDomain` 服务）：

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

3. 运行随包样例验证，或在会话中发一条无状态只读验活指令（例如：“用 `legal_coverage_check` 检查这份合同正文是否缺少保密、违约责任与争议解决条款”）：

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **格式边界提示**：条款树解析器接收 **UTF-8 纯文本合同**（不直接解析 `.pdf`；扫描件或 PDF 请先转为文本后再传入）。

卸载命令：`dsh plugin --profile web remove dsh-legal-clause`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **条款树拆解与持久化**：`legal_clause_tree` 识别常见条款编号层级，将节点映射至 12 项关键键或 `unresolved`，并存入 `legal_clause` v1 `contracts` 表（异常输入 fail-closed 报 `E_CLAUSE_TREE_INVALID`）。
- **内置 12 键与自定义 Playbook**：内置覆盖风险（`confidentiality`/`liability`/`indemnity`）、控制（`termination`/`assignment`/`governing_law`/`dispute`）、商务（`payment`/`price_adjustment`/`ip`）与履约（`warranty`/`data_protection`）四类共 12 项条款，也支持通过 `legal_playbook_register` 注册团队自定义版本。
- **编号完整性与无状态覆盖检查**：`legal_clause_integrity` 检测重号、跳号、乱序与超限编号（>5000 报 `E_CLAUSE_NUMBER_RANGE`）；`legal_coverage_check` 支持不落库快速检查纯文本覆盖率。
- **可校验 JSON 导出**：`legal_export_tree` 将条款树导出至 `exports/<contract_id>.json` 并返回文件 `sha256`。
- **科技成果转化合同 4 类路由与 28 条规则引擎（`reviewTechTransferContract`）**：覆盖技术转让（`ASSIGNMENT`）、技术许可（`LICENSE`）、合作开发（`CO_DEV`）与职务成果赋权作价入股（`EQUITY_EMPOWERMENT`），提供科研院所/企业双立场修改建议，涵盖民法典第 850 条非法垄断风险、国知局登记簿核查、财税〔2016〕36 号免税与同票陷阱、2026 商务部/科技部 48 号公告跨境前置登记、《科技进步法》第 32 条政府介入权、2025《反不正当竞争法》第 10 条及 DOCX `<w:vanish/>` 隐藏条款检测，返回标准 `DomainResultV1` 结果与抑制规则日志。

## 工作原理

![dsh-legal-clause 条款树流程图](docs/assets/dsh-legal-clause-flow-v5-light.svg)

输入的 UTF-8 合同纯文本经编号解析器切分为树状节点后，并行完成 12 键/自定义 Playbook 匹配与编号完整性扫描；写入侧工具将数据持久化至本地 `legal_clause` 存储域，并按需导出 JSON 供下游审查复用。

![dsh-legal-clause quickstart 终端输出](docs/assets/quickstart.png)

## 命令、工具与界面

本插件为纯 Host 工具插件，不注册斜杠命令、Web 路由或客户端 UI 面板，共提供 7 个工具：

| 工具 | 风险级别 | 说明 |
|---|---|---|
| `legal_playbook` | R0 只读 | 查看内置 12 项关键条款 Playbook |
| `legal_clause_tree` | R1 本地写 | 拆解编号条款树、映射 Playbook 并写入 `contracts` 表 |
| `legal_playbook_register` | R1 本地写 | 注册自定义版本化 Playbook 至 `playbooks` 表 |
| `legal_playbook_check` | R0 只读 | 按指定 Playbook 检查已入库合同的 `present` / `missing` / `coverage` |
| `legal_export_tree` | R1 本地写 | 导出条款树为 `exports/<contract_id>.json` 并返回 `sha256` |
| `legal_clause_integrity` | R0 只读 | 检查条款重号、跳号、乱序与编号越界 |
| `legal_coverage_check` | R0 只读 | 对纯文本执行无状态条款覆盖检查 |

完整参数与错误码说明见 [docs/configuration.md](docs/configuration.md)。

## 配置

本插件无 Schemastery 配置键；可通过环境变量 `DSH_CLAUSE_HOME`（默认 `$DSH_HOME/storages/dsh-legal-clause`）与 `DSH_HOME` 控制存储与导出路径。完整环境变量与错误码表见 [docs/configuration.md](docs/configuration.md)。

## 安全边界、权限与已知限制

- **纯本地存储与零外联**：不联网、不调用外部模型；仅在 `DSH_CLAUSE_HOME` 及 `legal_clause` 本地存储域写入，不修改用户原始合同文件。
- **输入限制**：仅接收 UTF-8 纯文本（建议单份 ≤1 MB），不直接解析 PDF/DOCX 二进制格式；导出文件名严格受 `[A-Za-z0-9._-]{1,120}` 约束。
- **确定性边界**：条款映射与完整性检查基于规则与编号结构，供法务审阅辅助，不替代律师意见。

## 兼容性

| 维度 | 要求 |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| 宿主服务依赖 | `tools`、`storageDomain` |
| 运行时依赖 | `fflate 0.8.4`、`zod 4.6.6` |

## 扩展与进阶

- **注册行业专属 Playbook**：通过 `legal_playbook_register` 按版本号管理采购、SaaS 或数据合规专属条款清单，再用 `legal_playbook_check` 对历史合同重新评估覆盖率。
- **无状态预检**：在正式入库前，可先用 `legal_clause_integrity` 与 `legal_coverage_check` 快速筛选格式或编号异常文本。

## FAQ

**未识别到 12 项关键键的条款会丢失吗？**  
不会。所有未命中的编号条款都会保留在条款树中并归入 `unresolved` 报告，方便人工核查。

**为什么 `legal_clause_integrity` 会报 `E_CLAUSE_NUMBER_RANGE`？**  
当条款编号超过 5000 时会触发安全阈值拦截，通常是因为正文中的年份（如 `2026.`）或大额数字被误置于行首。

**测试时如何避免写入正式 profile 的存储域？**  
运行前将 `DSH_CLAUSE_HOME` 或 `DSH_HOME` 指向临时目录即可完全隔离。

## 生态与互操作

- 所有工具均位于 `legal_*` 命名空间，存储域独立使用 `legal_clause`（v1）；可与 [dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake)、[dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite)、[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance) 串联使用。
- 完整 99 个 PerryLink DSH 插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

`pnpm run check` 依次执行 `lint`、`typecheck`、`test` 与 `gate:sku10`。本项目采用 [Apache License 2.0](LICENSE) 开源，另见 `NOTICE` 与 `THIRD-PARTY-NOTICES`。社区插件，与 DeepSeek 官方无关。

<!-- automd:footer -->
<!-- /automd:footer -->
