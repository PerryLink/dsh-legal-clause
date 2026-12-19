import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewLegalClauseV2 } from '../lib/v2-domain-ops.js';

test('reviewLegalClauseV2 flags deterministic high-risk clause triggers', () => {
  const res = reviewLegalClauseV2(
    'Vendor accepts unlimited liability for all indirect damages.',
    {
      snapshotId: 'clause-2026',
      effectiveFrom: '2026-01-01',
      effectiveTo: '2026-12-31',
      forbiddenPatterns: [
        { id: 'LIAB-01', keyword: 'unlimited liability', severity: 'high', fallback: 'Cap liability at 12 months fees.' },
      ],
    },
    '2026-06-01',
  );
  assert.equal(res.schemaVersion, 'DomainResult/v1');
  assert.equal(res.data.length, 1);
  assert.equal(res.data[0]?.ruleId, 'LIAB-01');
  assert.equal(res.data[0]?.source, 'deterministic_rule');
});
