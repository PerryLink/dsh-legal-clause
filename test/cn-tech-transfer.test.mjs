import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TECH_TRANSFER_RULES,
  detectTechTransferArchetype,
  reviewTechTransferContract,
} from '../lib/core/cn-tech-transfer.js';

test('TECH_TRANSFER_RULES contains all 28 deterministic rules', () => {
  assert.equal(TECH_TRANSFER_RULES.length, 28);
});

test('detectTechTransferArchetype routes all 4 contract archetypes', () => {
  assert.equal(detectTechTransferArchetype('职务科技成果作价入股与赋权协议'), 'EQUITY_EMPOWERMENT');
  assert.equal(detectTechTransferArchetype('校企合作开发与联合研发合同'), 'CO_DEV');
  assert.equal(detectTechTransferArchetype('发明专利权转让合同'), 'ASSIGNMENT');
  assert.equal(detectTechTransferArchetype('专利实施排他许可合同'), 'LICENSE');
});

test('reviewTechTransferContract flags stale AUCL Art.9, 2026 No.48 cross-border, DOCX vanish, and logs suppressed rules', () => {
  const sample = [
    '技术许可合同',
    '甲方许可乙方在境外使用本专利技术，按销售额3%提成。',
    '商业秘密保护依照《反不正当竞争法》第九条执行。',
  ].join('\n');

  const res = reviewTechTransferContract(sample, {
    archetype: 'LICENSE',
    stance: 'INSTITUTE_LICENSOR',
    rawDocxXml: '<w:r><w:rPr><w:vanish/></w:rPr><w:t>隐藏免责条款</w:t></w:r>',
  });

  assert.equal(res.schemaVersion, 'DomainResult/v1');
  assert.equal(res.domain, 'legal-clause');
  const hitIds = new Set(res.data.findings.map((f) => f.ruleId));
  assert.ok(hitIds.has('TT-009')); // missing exclusive/sole/non-exclusive
  assert.ok(hitIds.has('TT-015')); // missing audit right for royalty
  assert.ok(hitIds.has('TT-020')); // 2026 No.48 cross-border pre-registration
  assert.ok(hitIds.has('TT-023')); // stale AUCL Art.9
  assert.ok(hitIds.has('TT-028')); // DOCX w:vanish hidden text
  assert.ok(res.warnings.length > 0);
  // CO_DEV-only rule TT-006 must be logged as suppressed
  assert.ok(res.data.suppressedRules.some((s) => s.ruleId === 'TT-006'));
});

test('legal_tech_transfer_review tool is registered in createTools and executes end-to-end', async () => {
  const { createTools } = await import('../lib/plugin/tools.js');
  const noopTable = {
    get: () => undefined,
    entries: () => [][Symbol.iterator](),
    size: 0,
    put: async () => {},
  };
  const tools = createTools({ contracts: noopTable, baseDir: '/tmp/legal-tt' });
  const ttTool = tools.find((t) => t.name === 'legal_tech_transfer_review');
  assert.ok(ttTool, 'legal_tech_transfer_review should be registered');
  const out = await ttTool.execute({
    contract_text: '职务科技成果作价入股与赋权协议\n商业秘密保护依照《反不正当竞争法》第九条执行。',
    stance: 'ENTERPRISE_LICENSEE',
  });
  assert.equal(out.schemaVersion, 'DomainResult/v1');
  assert.equal(out.archetype, 'EQUITY_EMPOWERMENT');
  assert.equal(out.stance, 'ENTERPRISE_LICENSEE');
  assert.ok(out.findingCount > 0);
});
