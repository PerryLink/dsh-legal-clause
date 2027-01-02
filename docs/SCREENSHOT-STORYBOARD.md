# Screenshot Storyboard — dsh-legal-clause

## Shot 1: Tool Result Card (`docs/assets/dsh-legal-clause-tool-card-2026-12-13.png`)
- **Goal**: Show `legal_clause_tree` and `legal_playbook_check` on `samples/quickstart/input/synthetic-nda-2026.txt`.
- **Key elements visible**: Parsed clause tree, `present` / `missing` / `unresolved` breakdown across the 12-key playbook.

## Shot 2: Quickstart Terminal Output (`docs/assets/quickstart.png`)
- **Goal**: Show `pnpm build && node samples/quickstart/run.mjs --check` matching `samples/quickstart/expected/result.json`.

## Shot 3: Workflow Diagram (`docs/assets/dsh-legal-clause-flow-v5-light.svg`)
- **Goal**: Illustrate UTF-8 contract text -> numbered clause tree parser -> playbook mapping & integrity check -> local `legal_clause` store & SHA-256 JSON export.
