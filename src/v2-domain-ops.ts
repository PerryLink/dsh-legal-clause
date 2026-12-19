export interface ClausePlaybookSnapshot {
  readonly snapshotId: string;
  readonly effectiveFrom: string;
  readonly effectiveTo: string;
  readonly forbiddenPatterns: readonly { id: string; keyword: string; severity: 'high' | 'medium'; fallback: string }[];
}

export interface ClauseFinding {
  readonly ruleId: string;
  readonly severity: 'high' | 'medium';
  readonly matchedKeyword: string;
  readonly fallbackSuggestion: string;
  readonly source: 'deterministic_rule';
}

export interface DomainResultV1<T> {
  readonly schemaVersion: 'DomainResult/v1';
  readonly domain: 'legal-clause';
  readonly pinnedSnapshotId: string;
  readonly disclaimer: string;
  readonly data: T;
  readonly warnings: readonly string[];
}

export function reviewLegalClauseV2(
  clauseText: string,
  snapshot: ClausePlaybookSnapshot,
  asOfDate: string,
): DomainResultV1<readonly ClauseFinding[]> {
  const warnings: string[] = [];
  if (asOfDate < snapshot.effectiveFrom || asOfDate > snapshot.effectiveTo) {
    warnings.push(`Playbook snapshot ${snapshot.snapshotId} is outside effective period.`);
  }
  const normalized = clauseText.toLowerCase();
  const findings: ClauseFinding[] = [];
  for (const rule of snapshot.forbiddenPatterns) {
    if (normalized.includes(rule.keyword.toLowerCase())) {
      findings.push({
        ruleId: rule.id,
        severity: rule.severity,
        matchedKeyword: rule.keyword,
        fallbackSuggestion: rule.fallback,
        source: 'deterministic_rule',
      });
    }
  }
  return {
    schemaVersion: 'DomainResult/v1',
    domain: 'legal-clause',
    pinnedSnapshotId: snapshot.snapshotId,
    disclaimer: 'Automated clause screening only; not formal legal advice. Have qualified counsel review before signing.',
    data: findings,
    warnings,
  };
}
