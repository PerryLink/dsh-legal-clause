# Changelog

## [Unreleased]

## [0.3.3] - 2027-01-02

- Docs: standardize the 11-language READMEs, market docs, and documentation gate.
- Release: patch version bump.

## [0.3.2] - 2026-12-27

- Compatibility: support DeepSeek Harness `0.4.0-rc.1` and Node `>=24.9.0 <25 || >=26.13.1`.

## [0.3.1] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.3.0] - 2026-12-23

### Added

- CN technology-transfer contract engine: 4 archetypes (`ASSIGNMENT`, `LICENSE`, `CO_DEV`, `EQUITY_EMPOWERMENT`), 28 deterministic rules, and DomainResultV1 export.

## [0.2.14] - 2026-12-23

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.13] - 2026-12-21

- Maintenance release: sync the latest repository state, metadata and documentation.

## [0.2.12] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.

## [0.2.11] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.10] - 2026-12-15

### Fixed

- Security, correctness, documentation, and DSH 0.3.x compatibility fixes from the 2026-12-14 audit; peer dependencies and docs aligned to the 0.3 line.

## [0.2.9] - 2026-12-13

### Changed

- Docs: the five-language README hero is now a **real tool-result-card screenshot** instead of an illustrative banner — `docs/assets/dsh-legal-clause-tool-card-2026-12-13.png`, captured with Playwright from the live DeepSeek Harness `dsh-v0.3.0-rc.1` Web UI rendering a fixture session whose tool results are this plugin's genuine `legal_clause_tree` / `legal_playbook_check` / `legal_clause_integrity` / `legal_coverage_check` / `legal_export_tree` output on `samples/quickstart/input/synthetic-nda-2026.txt` (10 clauses, 0 unresolved; playbook coverage 0.83 with 2 missing keys — price_adjustment, data_protection; 0 numbering issues). `capture.json` (new) and `screenshots.json` record the capture as `real: true` together with the session fixture, generation command, selectors, assertions and sha256. The five READMEs also gain a current-version line (they had none). Generated banner/flow/demo images stay in docs/assets. No code/API change.

## [0.2.1] — 2026-11-13

### Changed

- Dev dependencies: bump `@deepseek-ai/schemastery` from 3.18.5 to 3.19.0 (#8). No runtime API change.

## [0.2.0] — 2026-11-13

### Breaking

- Tool names no longer contain a dot: `legal.clause_tree` → `legal_clause_tree`, and the same for the other six (`legal_playbook`, `legal_playbook_register`, `legal_playbook_check`, `legal_export_tree`, `legal_clause_integrity`, `legal_coverage_check`). Providers validate the `tools[].name` field against `^[a-zA-Z0-9_-]+$`; the dotted names invalidated the whole `tools` array, so the plugin registered but every request carrying its tools was rejected with `Invalid 'tools[N].name'`. Minor bump because tool names are part of the 0.1.0 compatibility promise — update prompts, saved calls and permission rules that still say `legal.*`. Fixes #9.
- `test/tool-name-wire.test.mjs` pins the wire pattern so a new tool cannot reintroduce a dot.

## [0.1.0] — 2026-11-03

### Stable

- First non-alpha release: tool names and the CLI surface are covered by a
  compatibility promise (breaking changes require a minor bump).
- Ships a quickstart sample, a one-line prompt, a permission block and real captures.

## [0.1.0] — 2026-11-01

### Security / Fixes

- Path-traversal guard, bounded clause-number gap detection (a huge clause number no longer expands millions of issues).


### Added

- `legal_coverage_check`: coverage against the 12-key playbook — mapped keys, missing keys and the coverage ratio. Read-only; it does not judge clause quality. Verified by `node --test test/*.test.mjs` (11/11).

## [0.2.8] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.2.7] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.2.6] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.5] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.2.4] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

## [0.2.3] - 2026-11-22

### Changed

- Marketplace display metadata: icon, localized title/description, author.

## [0.2.2] - 2026-11-22

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.1 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

### Added

- `legal_clause_integrity`: contract numbering QA — duplicate clause numbers, missing top-level numbers and out-of-order numbering, with stable issue codes. Read-only. Verified by `node --test test/*.test.mjs` (8/8).

## [0.1.0-alpha.8] — 2026-11-01

### Changed

- Documentation: five-language fixture/acceptance links now resolve on npm; added specific related-checker/tool links.
- Marketplace metadata: taxonomy category, archetype, domains and status; docs page now shows the same.
- Added a real terminal hero (and GIF for the active docs set) plus `TROUBLESHOOTING.md`.

All notable changes to `dsh-legal-clause` are documented here. The format follows Keep a Changelog; this project uses alpha versions.

## [0.1.0-alpha.7] — 2026-11-01

### Added

- Five-language READMEs: English, 简体中文, Español, Português, हिन्दी.
- Local workflow SVG at `docs/assets/dsh-legal-clause-flow.svg`.
- Family cross-links (domain index, checker family, `perrylink-dsh-kit`), compatibility, permissions, and related-work sections.
- Standard repository files: `SECURITY.md`, `PRIVACY.md`, `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, and `icon.svg`.

### Changed

- README aligned with the PerryLink DSH checker/plugin family style; package remains public/synthetic, alpha, not GA.

## [Earlier]

Earlier alpha builds are available from npm and GitHub Releases; this file starts at the family-standard documentation wave.
