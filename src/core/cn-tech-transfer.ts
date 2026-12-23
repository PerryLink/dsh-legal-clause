import type { DomainResultV1 } from '../v2-domain-ops.js';

export type TechTransferArchetype =
  | 'ASSIGNMENT'
  | 'LICENSE'
  | 'CO_DEV'
  | 'EQUITY_EMPOWERMENT';

export type TechTransferStance =
  | 'INSTITUTE_LICENSOR'
  | 'ENTERPRISE_LICENSEE';

export interface TechTransferRuleDef {
  readonly id: string;
  readonly title: string;
  readonly category: 'ownership' | 'license_scope' | 'revenue' | 'confidentiality' | 'compliance' | 'liability' | 'integrity';
  readonly severity: 'error' | 'warn';
  readonly appliesTo: readonly TechTransferArchetype[];
  readonly legalBasis: string;
  readonly checkKind: 'missing_all' | 'forbidden_any';
  readonly keywords: readonly string[];
  readonly requiresContext?: readonly string[];
  readonly instituteAdvice: string;
  readonly enterpriseAdvice: string;
}

export interface TechTransferFinding {
  readonly ruleId: string;
  readonly title: string;
  readonly category: TechTransferRuleDef['category'];
  readonly severity: 'error' | 'warn';
  readonly legalBasis: string;
  readonly advice: string;
  readonly matchedEvidence?: string;
}

export interface SuppressedRuleEntry {
  readonly ruleId: string;
  readonly reason: string;
}

export interface TechTransferReviewData {
  readonly archetype: TechTransferArchetype;
  readonly archetypeConfidence: 'explicit' | 'inferred';
  readonly stance: TechTransferStance;
  readonly evaluatedRuleCount: number;
  readonly findings: readonly TechTransferFinding[];
  readonly suppressedRules: readonly SuppressedRuleEntry[];
}

export interface TechTransferReviewOptions {
  readonly archetype?: TechTransferArchetype;
  readonly stance?: TechTransferStance;
  readonly isDomesticOnly?: boolean;
  readonly rawDocxXml?: string;
  readonly snapshotId?: string;
}

export const TECH_TRANSFER_DISCLAIMER =
  '仅作科技成果转化合同条款缺失、权属冲突与合规风险辅助审阅，不构成正式法律意见或税务筹划结论；重大交易、跨境技术出口及涉税认定请由执业律师或主管机关复核。';

export const TECH_TRANSFER_RULES: readonly TechTransferRuleDef[] = [
  {
    id: 'TT-001',
    title: '背景知识产权（Background IP）清单与权属边界未界定',
    category: 'ownership',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第845条',
    checkKind: 'missing_all',
    keywords: ['背景知识产权', '原有知识产权', '已有专利', 'Background IP'],
    instituteAdvice: '列明科研团队已有专利、软件著作权与实验数据库清单，明确仍归属院所所有。',
    enterpriseAdvice: '要求对方提供完整背景 IP 清单并确认本协议实施所必需的背景 IP 授权范围。',
  },
  {
    id: 'TT-002',
    title: '前景知识产权（Foreground IP）归属与专利申请权未明确',
    category: 'ownership',
    severity: 'error',
    appliesTo: ['CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第859条',
    checkKind: 'missing_all',
    keywords: ['前景知识产权', '新产生知识产权', '申请专利的权利', '研发成果归属'],
    instituteAdvice: '明确委托/合作开发新成果归属比例及完成人署名权，避免默认规则引发争议。',
    enterpriseAdvice: '明确企业出资形成的前景成果归属或独占实施权，防范研发方默认取得全部申请权。',
  },
  {
    id: 'TT-003',
    title: '后续改进技术成果归属与分享条款缺失',
    category: 'ownership',
    severity: 'error',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第875条',
    checkKind: 'missing_all',
    keywords: ['后续改进', '改进成果', '衍生技术', '回授'],
    instituteAdvice: '按互利原则约定各方改进成果归改进方所有，并对核心平台改进保留非独占学术回授。',
    enterpriseAdvice: '明确企业独立工程化改进成果归企业所有，拒绝单方无偿独占回授。',
  },
  {
    id: 'TT-004',
    title: '疑似非法垄断技术或过度限制研发条款（民法典第850条无效风险）',
    category: 'ownership',
    severity: 'error',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV'],
    legalBasis: '《民法典》第850条',
    checkKind: 'forbidden_any',
    keywords: ['禁止对方进行后续研发', '无偿独占回授', '不得研发同类技术', '永久禁止改进'],
    instituteAdvice: '删除限制对方合理技术改进或单方无偿独占回授的条款，避免触发合同无效风险。',
    enterpriseAdvice: '坚决删除禁止企业自主研发或强制无偿独占回授的垄断性限制条款。',
  },
  {
    id: 'TT-005',
    title: '专利权属瑕疵：未约定查验国知局登记簿质押、查封与在先许可',
    category: 'ownership',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第868条',
    checkKind: 'missing_all',
    keywords: ['专利登记簿', '无质押', '无查封', '在先许可'],
    instituteAdvice: '主动披露已备案的普通许可或项目资助限制，在交割清单中如实陈述权利状态。',
    enterpriseAdvice: '将提交国家知识产权局最新《专利登记簿副本》（无质押、无司法查封、无冲突许可）列为付款先决条件。',
  },
  {
    id: 'TT-006',
    title: '共有专利实施、许可与收益分配规则未约定',
    category: 'ownership',
    severity: 'warn',
    appliesTo: ['CO_DEV'],
    legalBasis: '《民法典》第860条',
    checkKind: 'missing_all',
    keywords: ['共有专利', '共同申请', '优先受让', '共有成果'],
    instituteAdvice: '明确共有专利单方实施是否需分成、对外普通许可收益分成比例及年费分担。',
    enterpriseAdvice: '约定企业可独立商业化实施共有专利，并明确对方对外普通许可的限制与收益分配。',
  },
  {
    id: 'TT-007',
    title: '职务科技成果权属与完成人知情/同意确认缺失',
    category: 'ownership',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《促进科技成果转化法》第44条',
    checkKind: 'missing_all',
    keywords: ['职务科技成果', '完成人', '单位决议', '公示'],
    instituteAdvice: '附具单位内部审批/公示记录及主要完成人知情确认，完善国资与内控留痕。',
    enterpriseAdvice: '要求高校/院所出具职务成果合法处置决议及无权属纠纷承诺函。',
  },
  {
    id: 'TT-008',
    title: '高校/科研院所保留非商业科研与教学使用权未约定',
    category: 'license_scope',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《促进科技成果转化法》第18条',
    checkKind: 'missing_all',
    keywords: ['科研教学', '非商业研究', '学术研究使用权', '教学使用权'],
    instituteAdvice: '务必保留高校/院所及完成团队继续开展非商业教学、科研与学术交流的免费使用权。',
    enterpriseAdvice: '可接受对方保留非商业教学科研权，但应限定不得向第三方商业机构转授或泄露技术秘密。',
  },
  {
    id: 'TT-009',
    title: '许可类型（独占/排他/普通）表述缺失或混用',
    category: 'license_scope',
    severity: 'error',
    appliesTo: ['LICENSE'],
    legalBasis: '《民法典》第864条',
    checkKind: 'missing_all',
    keywords: ['独占许可', '排他许可', '普通许可'],
    instituteAdvice: '精确区分独占/排他/普通许可，避免误用“独家”导致院所自身丧失实施权。',
    enterpriseAdvice: '明确写明“独占实施许可”或“排他实施许可”的法律定义，避免口语化“独家”引发歧义。',
  },
  {
    id: 'TT-010',
    title: '许可地域范围、应用行业领域与有效期限约定不完整',
    category: 'license_scope',
    severity: 'warn',
    appliesTo: ['LICENSE'],
    legalBasis: '《民法典》第864条',
    checkKind: 'missing_all',
    keywords: ['地域', '区域', '应用领域', '许可期限'],
    instituteAdvice: '按细分行业与地域切分许可权限，保留其他应用领域的二次转化空间。',
    enterpriseAdvice: '确保许可地域与主营市场匹配，且许可期限覆盖产品完整商业生命周期。',
  },
  {
    id: 'TT-011',
    title: '分许可（Sublicense）权限及关联方使用边界未明确',
    category: 'license_scope',
    severity: 'warn',
    appliesTo: ['LICENSE'],
    legalBasis: '《民法典》第867条',
    checkKind: 'missing_all',
    keywords: ['分许可', '转许可', '再许可', '关联公司'],
    instituteAdvice: '原则上禁止未经书面同意的分许可；如允许分许可，须约定分许可收益分成比例。',
    enterpriseAdvice: '争取将控股子公司与代工厂纳入允许使用范围，明确分许可审批机制。',
  },
  {
    id: 'TT-012',
    title: '专利到期、被宣告无效或技术秘密公开后的费用调整机制缺失',
    category: 'license_scope',
    severity: 'warn',
    appliesTo: ['LICENSE'],
    legalBasis: '《民法典》第877条',
    checkKind: 'missing_all',
    keywords: ['宣告无效', '专利到期', '进入公有领域', '费用调整'],
    instituteAdvice: '约定专利无效不追溯已支付的入门费与已实现提成，仅对后续专利许可部分调整。',
    enterpriseAdvice: '约定核心专利被宣告无效或技术秘密非因己方过错公开时，许可费自动下调或有权解约。',
  },
  {
    id: 'TT-013',
    title: '交付物验收标准、验收周期与技术指导义务未量化',
    category: 'license_scope',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV'],
    legalBasis: '《民法典》第866条',
    checkKind: 'missing_all',
    keywords: ['验收标准', '验收指标', '技术资料', '技术指导'],
    instituteAdvice: '量化交付资料清单与技术指导人天上限，设置“逾期未提异议视为验收通过”条款。',
    enterpriseAdvice: '将关键性能参数与中试可复现性写入验收标准，并与里程碑付款挂钩。',
  },
  {
    id: 'TT-014',
    title: '提成基数（净销售额/毛利）定义与扣除项不明确',
    category: 'revenue',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE'],
    legalBasis: '《民法典》第846条',
    checkKind: 'missing_all',
    keywords: ['净销售额', '提成基数', '入门费', '固定价款', '一次性支付'],
    requiresContext: ['提成', '分成', '销售额'],
    instituteAdvice: '清晰界定净销售额扣除项上限，防范通过关联公司低价转移定价压低提成基数。',
    enterpriseAdvice: '明确扣除退货、增值税、运费及商业折扣，避免按含税毛额重复计提。',
  },
  {
    id: 'TT-015',
    title: '提成合同缺少财务审计权与账簿查阅条款',
    category: 'revenue',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE'],
    legalBasis: '《民法典》第846条',
    checkKind: 'missing_all',
    keywords: ['审计权', '查阅账簿', '第三方审计', '会计账目'],
    requiresContext: ['提成', '分成', '销售额'],
    instituteAdvice: '约定每年可委托第三方审计一次，差额超过5%由被许可方承担审计费用并补足滞纳金。',
    enterpriseAdvice: '限定审计提前通知期、频率（如每年不超过一次）及审计机构保密义务。',
  },
  {
    id: 'TT-016',
    title: '独占/排他许可缺少最低保底提成或未实施回购/转普通许可机制',
    category: 'revenue',
    severity: 'warn',
    appliesTo: ['LICENSE'],
    legalBasis: '《促进科技成果转化法》第18条',
    checkKind: 'missing_all',
    keywords: ['保底', '最低提成', '转普通许可', '未实施'],
    requiresContext: ['独占', '排他'],
    instituteAdvice: '为独占/排他许可增设年度最低保底提成或满2年未商业化自动转为普通许可条款。',
    enterpriseAdvice: '结合产品研发与取证周期设定合理的宽限期，避免研发尚未完成即触发保底违约。',
  },
  {
    id: 'TT-017',
    title: '财税〔2016〕36号增值税免税、技术合同认定登记与同票开具风险',
    category: 'revenue',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV'],
    legalBasis: '财税〔2016〕36号附件3',
    checkKind: 'missing_all',
    keywords: ['技术合同认定登记', '财税〔2016〕36号', '免征增值税', '同一张发票'],
    instituteAdvice: '明确技术合同认定登记责任方；配套技术咨询/服务须与主合同同票开具以合规享受免税。',
    enterpriseAdvice: '确认发票类型（免税普票 vs 专票进项抵扣）对综合税负的影响，提前与财务对齐。',
  },
  {
    id: 'TT-018',
    title: '作价入股/赋权：未明确股权定价、科研团队奖励比例及反稀释保护',
    category: 'revenue',
    severity: 'warn',
    appliesTo: ['EQUITY_EMPOWERMENT'],
    legalBasis: '《促进科技成果转化法》第45条',
    checkKind: 'missing_all',
    keywords: ['作价入股', '股权比例', '反稀释', '评估定价'],
    instituteAdvice: '明确评估/协议定价及公示程序、科研团队不低于50%（或单位制度比例）奖励及首轮反稀释保护。',
    enterpriseAdvice: '明确技术出资权属交割完成时间、实缴验资责任及退出/回购触发条件。',
  },
  {
    id: 'TT-019',
    title: '财政资助成果未披露《科技进步法》第32条政府介入权',
    category: 'compliance',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《科学技术进步法》第32条',
    checkKind: 'missing_all',
    keywords: ['政府介入权', '财政性资金', '合理期限', '科技进步法'],
    requiresContext: ['国家自然科学基金', '国家重点研发', '财政资金', '科技计划'],
    instituteAdvice: '如实披露项目财政资助来源及《科技进步法》第32条无正当理由未实施时的国家介入权。',
    enterpriseAdvice: '核查标的成果是否含财政资助限制，评估政府介入权对独占商业化的潜在影响。',
  },
  {
    id: 'TT-020',
    title: '跨境技术转移/许可未约定 2026 年商务部/科技部 48 号公告前置登记',
    category: 'compliance',
    severity: 'error',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '商务部/科技部公告2026年第48号',
    checkKind: 'missing_all',
    keywords: ['48号公告', '技术出口', '前置登记', '出口管制'],
    requiresContext: ['境外', '跨境', '海外', '出口', '外国', '外资'],
    instituteAdvice: '涉及 AI、生物医药、光伏等敏感领域跨境转移，必须将 2026 年 48 号公告前置登记及出口许可作为生效先决条件。',
    enterpriseAdvice: '明确跨境交付与技术出口许可办理责任方、审批周期及未获批时的无责解约退款机制。',
  },
  {
    id: 'TT-021',
    title: '保密信息范围及法定例外情形未完整界定',
    category: 'confidentiality',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第845条',
    checkKind: 'missing_all',
    keywords: ['保密例外', '公知信息', '独立开发', '司法强制'],
    instituteAdvice: '列明保密信息载体标识方式及四类标准例外（已公开、合法自第三方取得、独立开发、依法披露）。',
    enterpriseAdvice: '确保保密例外覆盖企业独立研发与监管合规披露，避免背负无限保密责任。',
  },
  {
    id: 'TT-022',
    title: '保密期限及合同终止后存续条款缺失',
    category: 'confidentiality',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《反不正当竞争法》（2025修订）第10条',
    checkKind: 'missing_all',
    keywords: ['保密期限', '终止后继续有效', '直至公开', '存续'],
    instituteAdvice: '区分一般商业信息（3~5年）与核心技术秘密（持续至非因违约进入公有领域之日）。',
    enterpriseAdvice: '对非核心一般信息设定合理固定期限，避免长期合规管理成本失控。',
  },
  {
    id: 'TT-023',
    title: '法条引用过时：引用旧版《反不正当竞争法》第九条而非 2025 修订第十条',
    category: 'confidentiality',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《反不正当竞争法》（2025修订）第10条',
    checkKind: 'forbidden_any',
    keywords: ['反不正当竞争法》第九条', '反不正当竞争法第9条'],
    instituteAdvice: '将过时的《反不正当竞争法》第9条更新为 2025 年修订版第10条。',
    enterpriseAdvice: '将过时的《反不正当竞争法》第9条更新为 2025 年修订版第10条。',
  },
  {
    id: 'TT-024',
    title: '研发过程数据与失败实验数据（Negative Data）保密及归属未界定',
    category: 'confidentiality',
    severity: 'warn',
    appliesTo: ['CO_DEV', 'LICENSE', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《反不正当竞争法》（2025修订）第10条',
    checkKind: 'missing_all',
    keywords: ['失败实验', '过程数据', '原始实验记录', 'Negative Data'],
    instituteAdvice: '明确原始实验记录与失败路径数据仍属科研机构核心技术秘密，限定对方使用范围。',
    enterpriseAdvice: '要求同步交付关键工艺边界与失败参数记录，避免产业化阶段重复试错。',
  },
  {
    id: 'TT-025',
    title: '学术论文发表与专利申请前脱敏审阅窗口期（30~60日）缺失',
    category: 'confidentiality',
    severity: 'warn',
    appliesTo: ['CO_DEV', 'LICENSE', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第845条',
    checkKind: 'missing_all',
    keywords: ['论文发表', '审阅期', '延迟发表', '专利申请前'],
    instituteAdvice: '约定发表论文前30~60日送交对方做商业秘密脱敏审查，但不应构成对学术发表的无限期否决。',
    enterpriseAdvice: '约定高校发表论文或学位答辩前须预留至少45~60日窗口，以便先行提交专利申请防止丧失新颖性。',
  },
  {
    id: 'TT-026',
    title: '第三方知识产权侵权抗辩责任与赔偿上限未界定',
    category: 'liability',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE'],
    legalBasis: '《民法典》第874条',
    checkKind: 'missing_all',
    keywords: ['第三方侵权', '赔偿上限', '侵权抗辩', '不侵权保证'],
    instituteAdvice: '《民法典》第874条默认由让与人/许可人承担侵权责任，院所务必约定赔偿总额上限（如不超过已收费用）。',
    enterpriseAdvice: '要求对方对已知核心权利瑕疵承担抗辩与赔偿责任，并明确赔偿覆盖范围。',
  },
  {
    id: 'TT-027',
    title: '违约金计算方法与争议解决管辖约定不完整',
    category: 'liability',
    severity: 'warn',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第845条',
    checkKind: 'missing_all',
    keywords: ['违约金', '仲裁', '知识产权法院', '管辖'],
    instituteAdvice: '明确违约金计算比例，并约定所在地知识产权法院或权威仲裁机构管辖。',
    enterpriseAdvice: '约定清晰的对等违约金与解除权条款，并优先选择技术审理经验丰富的知识产权法院或仲裁委。',
  },
  {
    id: 'TT-028',
    title: 'DOCX 合同检测到隐藏文字（w:vanish）注入风险',
    category: 'integrity',
    severity: 'error',
    appliesTo: ['ASSIGNMENT', 'LICENSE', 'CO_DEV', 'EQUITY_EMPOWERMENT'],
    legalBasis: '《民法典》第509条（诚信原则）',
    checkKind: 'forbidden_any',
    keywords: ['<w:vanish'],
    instituteAdvice: '在 DOCX 原文件中检出 <w:vanish/> 隐藏文字，请立即展开全部隐藏内容并重新核验。',
    enterpriseAdvice: '在 DOCX 原文件中检出 <w:vanish/> 隐藏文字，请立即展开全部隐藏内容并重新核验。',
  },
];

export function detectTechTransferArchetype(text: string): TechTransferArchetype {
  if (/作价入股|赋权|股权出资|持股比例/u.test(text)) return 'EQUITY_EMPOWERMENT';
  if (/合作开发|委托开发|联合研发/u.test(text)) return 'CO_DEV';
  if (/技术转让|专利权转让|专利申请权转让/u.test(text)) return 'ASSIGNMENT';
  return 'LICENSE';
}

export function reviewTechTransferContract(
  contractText: string,
  options: TechTransferReviewOptions = {},
): DomainResultV1<TechTransferReviewData> {
  const archetype = options.archetype ?? detectTechTransferArchetype(contractText);
  const archetypeConfidence = options.archetype ? 'explicit' : 'inferred';
  const stance: TechTransferStance = options.stance ?? 'INSTITUTE_LICENSOR';
  const combinedForXml = options.rawDocxXml ? `${contractText}\n${options.rawDocxXml}` : contractText;

  const findings: TechTransferFinding[] = [];
  const suppressedRules: SuppressedRuleEntry[] = [];
  let evaluatedRuleCount = 0;

  for (const rule of TECH_TRANSFER_RULES) {
    if (!rule.appliesTo.includes(archetype)) {
      suppressedRules.push({
        ruleId: rule.id,
        reason: `Not applicable to archetype ${archetype}`,
      });
      continue;
    }

    if (rule.id === 'TT-020' && options.isDomesticOnly === true) {
      suppressedRules.push({
        ruleId: rule.id,
        reason: 'Suppressed by exception param isDomesticOnly=true',
      });
      continue;
    }

    if (rule.requiresContext && !rule.requiresContext.some((kw) => contractText.includes(kw))) {
      suppressedRules.push({
        ruleId: rule.id,
        reason: `Context trigger not present (${rule.requiresContext.join('/')})`,
      });
      continue;
    }

    evaluatedRuleCount += 1;
    const advice = stance === 'INSTITUTE_LICENSOR' ? rule.instituteAdvice : rule.enterpriseAdvice;
    const targetText = rule.id === 'TT-028' ? combinedForXml : contractText;

    if (rule.checkKind === 'missing_all') {
      const hasAny = rule.keywords.some((kw) => targetText.includes(kw));
      if (!hasAny) {
        findings.push({
          ruleId: rule.id,
          title: rule.title,
          category: rule.category,
          severity: rule.severity,
          legalBasis: rule.legalBasis,
          advice,
        });
      }
    } else {
      const matched = rule.keywords.find((kw) => targetText.includes(kw));
      if (matched) {
        findings.push({
          ruleId: rule.id,
          title: rule.title,
          category: rule.category,
          severity: rule.severity,
          legalBasis: rule.legalBasis,
          advice,
          matchedEvidence: matched,
        });
      }
    }
  }

  return {
    schemaVersion: 'DomainResult/v1',
    domain: 'legal-clause',
    pinnedSnapshotId: options.snapshotId ?? 'pack-cn-tech-transfer@2027.1.0',
    disclaimer: TECH_TRANSFER_DISCLAIMER,
    data: {
      archetype,
      archetypeConfidence,
      stance,
      evaluatedRuleCount,
      findings,
      suppressedRules,
    },
    warnings: findings.some((f) => f.ruleId === 'TT-028')
      ? ['检测到 DOCX 隐藏文字标签 <w:vanish/>，存在隐蔽条款注入风险，建议拒签并人工全量审计 XML。']
      : [],
  };
}
