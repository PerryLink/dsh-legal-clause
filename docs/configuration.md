# `dsh-legal-clause` 配置与参考手册

本文档汇总 `dsh-legal-clause` 的环境变量、7 个工具的接口说明、内置 12 项关键条款 Playbook 与错误码表。

## 1. 插件配置与环境变量

本插件无 Schemastery 配置键，在 `cordis.patch.yml` 中插入一行即可启用（依赖宿主 `tools` 与 `storageDomain` 服务）：

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

| 环境变量 | 默认值 | 说明 |
|---|---|---|
| `DSH_CLAUSE_HOME` | `$DSH_HOME/storages/dsh-legal-clause` | 本地条款树存储与 JSON 导出基目录 |
| `DSH_HOME` | 宿主默认目录 | 存储基目录的父路径；测试时可指向临时目录隔离真实 profile |

## 2. 工具清单与参数

| 工具 | 风险 | 职责与关键参数 |
|---|---|---|
| `legal_playbook` | R0 只读 | 返回内置 12 项关键条款 Playbook（按 4 大类分组） |
| `legal_clause_tree` | R1 本地写 | 将纯文本合同按编号行（`1.` / `1.2` / `1)`）拆分为条款树，映射到 12 项键或 `unresolved`，写入 `legal_clause` v1 `contracts` 表 |
| `legal_playbook_register` | R1 本地写 | 注册自定义版本化 Playbook 并持久化至 `playbooks` 表 |
| `legal_playbook_check` | R0 只读 | 按指定 Playbook 核对已入库合同的覆盖情况，返回 `present` / `missing` / `coverage` |
| `legal_export_tree` | R1 本地写 | 将指定 `contract_id` 的条款树导出为 `exports/<contract_id>.json` 并返回 `sha256`（文件名受 `[A-Za-z0-9._-]{1,120}` 约束） |
| `legal_clause_integrity` | R0 只读 | 检查条款编号完整性：重号、跳号、乱序与超限编号（>5000 报 `E_CLAUSE_NUMBER_RANGE`） |
| `legal_coverage_check` | R0 只读 | 无状态纯文本条款覆盖率检查，不写入存储域 |

## 3. 内置 12 项关键条款 Playbook

| 分类 | 条款键 |
|---|---|
| 风险类（Risk） | `confidentiality`、`liability`、`indemnity` |
| 控制类（Control） | `termination`、`assignment`、`governing_law`、`dispute` |
| 商务类（Commercial） | `payment`、`price_adjustment`、`ip` |
| 履约类（Performance） | `warranty`、`data_protection` |

## 4. 常见错误码

| 错误码 | 触发场景 | 建议处理 |
|---|---|---|
| `E_CLAUSE_TREE_INVALID` | 合同文本为空、无有效编号结构或入参不合法（fail-closed） | 确认输入为 UTF-8 纯文本且包含明确条款编号（如 `1.`、`1.1`） |
| `E_PLAYBOOK_INVALID` | 自定义 Playbook 缺少必填键或格式不符合 Schema | 校验 Playbook ID、版本与条目结构后重试 |
| `E_PLAYBOOK_NOT_FOUND` | `legal_playbook_check` 指定的 Playbook 未注册 | 先调用 `legal_playbook_register` 或使用内置 12 键 Playbook |
| `E_CLAUSE_NUMBER_RANGE` | 条款编号超过安全上限（>5000） | 检查文本中是否误将年份或金额识别为条款编号 |
