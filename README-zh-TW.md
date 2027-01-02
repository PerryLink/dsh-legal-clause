# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） · Node `^24.22.3 || >=26.13.1` · 本地儲存零外聯

![dsh-legal-clause 工具結果卡片截圖](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## 簡介

`dsh-legal-clause` 是面向 DeepSeek Harness 的本地合約條款樹解析與 Playbook 覆蓋檢查外掛。它將純文字合約按編號拆解為結構化條款樹，對應至內建 12 項關鍵條款 Playbook（或自訂版本化 Playbook），定位缺失條款、未歸類條款（`unresolved`）與編號完整性問題，並支援帶 SHA-256 的 JSON 匯出與科技成果轉化合約 4 類路由（28 條規則引擎）。

## 快速上手

1. 安裝外掛：

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. 執行內建範例驗證：

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **格式邊界提示**：僅接收 UTF-8 純文字合約（不直接解析 `.pdf`）。卸載：`dsh plugin --profile web remove dsh-legal-clause`。

## 核心能力

- **條款樹拆解與持久化**：`legal_clause_tree` 解析編號層級並寫入本地 `legal_clause` 儲存域 `contracts` 表（異常輸入 fail-closed 報 `E_CLAUSE_TREE_INVALID`）。
- **內建 12 鍵與自訂 Playbook**：覆蓋風險、控制、商務與履約共 12 項條款，並可透過 `legal_playbook_register` 註冊自訂版本。
- **編號完整性與無狀態覆蓋檢查**：`legal_clause_integrity` 檢查重號、跳號、亂序與 >5000 越界（`E_CLAUSE_NUMBER_RANGE`）；`legal_coverage_check` 支援不落庫快速檢查。
- **可校驗 JSON 匯出與科技成果轉化引擎**：`legal_export_tree` 匯出 `exports/<contract_id>.json` 與 `sha256`；內建 `reviewTechTransferContract` 覆蓋技術轉讓、許可、合作開發與賦權作價入股 4 類路由共 28 條規則。

## 工作原理

![dsh-legal-clause 條款樹流程圖](docs/assets/dsh-legal-clause-flow-v5-light.svg)

輸入的 UTF-8 純文字經編號解析器切分為樹狀節點，並行完成 Playbook 匹配與編號完整性掃描，寫入本地 `legal_clause` 儲存域並按需匯出 JSON。

![dsh-legal-clause quickstart 終端輸出](docs/assets/quickstart.png)

## 命令、工具與介面

共提供 7 個本地工具：

| 工具 | 風險級別 | 說明 |
|---|---|---|
| `legal_playbook` | R0 唯讀 | 查看內建 12 項關鍵條款 Playbook |
| `legal_clause_tree` | R1 本地寫 | 拆解編號條款樹、映射 Playbook 並寫入 `contracts` 表 |
| `legal_playbook_register` | R1 本地寫 | 註冊自訂版本化 Playbook 至 `playbooks` 表 |
| `legal_playbook_check` | R0 唯讀 | 檢查已入庫合約的 `present` / `missing` / `coverage` |
| `legal_export_tree` | R1 本地寫 | 匯出 `exports/<contract_id>.json` 並回傳 `sha256` |
| `legal_clause_integrity` | R0 唯讀 | 檢查重號、跳號、亂序與編號越界 |
| `legal_coverage_check` | R0 唯讀 | 對純文字執行無狀態條款覆蓋檢查 |

完整參數見 [docs/configuration.md](docs/configuration.md)。

## 配置

無 Schemastery 配置鍵；可透過環境變數 `DSH_CLAUSE_HOME` 與 `DSH_HOME` 控制儲存與匯出路徑。詳見 [docs/configuration.md](docs/configuration.md)。

## 安全邊界、權限與已知限制

- **純本地零外聯**：不聯網、不呼叫外部模型，僅寫入 `DSH_CLAUSE_HOME` 與 `legal_clause` 儲存域。
- **輸入與定性邊界**：僅接收 UTF-8 純文字（建議 ≤1 MB）；僅作法務審閱輔助，不替代律師意見。

## 相容性

| 維度 | 要求 |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` PTC 預設模式） |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| 宿主服務依賴 | `tools`、`storageDomain` |
| 執行期依賴 | `fflate 0.8.4`、`zod 4.6.6` |

## 擴充與進階

- **自訂行業 Playbook**：使用 `legal_playbook_register` 管理採購、SaaS 或資料合規清單。
- **無狀態預檢**：入庫前先以 `legal_clause_integrity` 與 `legal_coverage_check` 快速篩查。

## FAQ

**未命中 12 鍵的條款會遺失嗎？**
不會，均保留於條款樹並歸入 `unresolved`。

**為什麼會報 `E_CLAUSE_NUMBER_RANGE`？**
條款編號超過 5000 會觸發安全攔截，常見於行首年份（如 `2026.`）。

## 生態與互操作

使用 `legal_*` 命名空間與獨立 `legal_clause`（v1）儲存域，可搭配 `dsh-legal-intake`、`dsh-contract-suite`、`dsh-contract-stance`。完整清單見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

以 [Apache License 2.0](LICENSE) 授權開源。
