# 合同条款与 Playbook 审查（dsh-legal-clause）

面向 DeepSeek Harness 的本地合同条款树拆解与 Playbook 覆盖检查插件：按编号将纯文本合同解析为条款树，对齐内置 12 项关键条款或自定义版本化 Playbook，排查缺失条款、未归类条款（`unresolved`）与编号异常，并内置科技成果转化合同 4 类路由与 28 项规则引擎。

## 适用场景

- 法务与采购初审纯文本合同，快速定位缺失的关键风险/控制/商务/履约条款
- 校验条款重号、跳号、乱序与超限编号（>5000 报 `E_CLAUSE_NUMBER_RANGE`）
- 审阅科技成果转化合同（技术转让、许可、合作开发、赋权作价入股）并获取双立场建议

## 核心能力

- **7 个本地工具**：覆盖条款树入库（`legal_clause_tree`）、自定义 Playbook 注册（`legal_playbook_register`）、覆盖检查（`legal_playbook_check` / `legal_coverage_check`）、编号完整性（`legal_clause_integrity`）及带 SHA-256 的 JSON 导出（`legal_export_tree`）。
- **内置 12 键与自定义 Playbook**：支持按版本号管理团队专属条款清单。
- **科技成果转化 28 规则引擎**：覆盖民法典第 850 条、国知局登记簿核查、财税〔2016〕36 号、2026 商务部/科技部 48 号公告与 DOCX `<w:vanish/>` 隐藏条款检测。
- **纯本地零外联**：仅写入 `DSH_CLAUSE_HOME` 与 `legal_clause` 存储域，不联网、不调用模型。

## 装完后第一句试试

> 我有一份 10 条的保密协议文本，帮我拆成条款树，看看 12 项关键条款缺哪几项。

## 边界说明

接收 UTF-8 纯文本（不直接解析 PDF）；结果仅供法务审阅辅助，不替代律师意见。
