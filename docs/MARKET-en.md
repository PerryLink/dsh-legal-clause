# Contract Clause & Playbook Review (dsh-legal-clause)

Local-only DeepSeek Harness plugin for numbered clause-tree parsing, 12-key / custom versioned playbook coverage auditing, numbering integrity checks, and a 28-rule tech-transfer contract review engine.

## When to Use

- First-pass review of UTF-8 plain-text contracts to spot missing or `unresolved` clauses
- Auditing clause numbering for duplicates, gaps, out-of-order sections, and >5000 outliers (`E_CLAUSE_NUMBER_RANGE`)
- Reviewing tech-transfer contracts (`ASSIGNMENT`, `LICENSE`, `CO_DEV`, `EQUITY_EMPOWERMENT`) with dual-stance guidance

## Core Capabilities

- **7 Local Tools**: `legal_playbook`, `legal_clause_tree`, `legal_playbook_register`, `legal_playbook_check`, `legal_export_tree` (with `sha256`), `legal_clause_integrity`, and stateless `legal_coverage_check`.
- **Built-In 12-Key & Versioned Playbooks**: Covers Risk, Control, Commercial, and Performance clauses plus team-defined playbooks.
- **Local-Only & Zero Network**: Writes strictly inside `DSH_CLAUSE_HOME` and the `legal_clause` storage domain; makes zero network or model calls.

## Try This First

> Split this 10-clause NDA into a clause tree and show which of the 12 key playbook clauses are missing.

## Scope Notice

Accepts UTF-8 plain text (convert PDFs to text first); deterministic rule mapping assists review and is not legal advice.
