# dsh-legal-clause

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) · Node `^24.22.3 || >=26.13.1` · Local storage only, no network calls, no model calls
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **7,107** (2026-10-31 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-legal-clause); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

![dsh-legal-clause tool result card screenshot](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Overview

`dsh-legal-clause` is a local contract clause-tree parser and playbook coverage plugin for DeepSeek Harness. It splits numbered plain-text contracts (`1.`, `1.2`, `1)`) into a structured clause tree, maps clauses to a built-in 12-key playbook (or custom versioned playbooks), reports missing/unresolved clauses and numbering integrity issues, and stores results in the local `legal_clause` storage domain with SHA-256 JSON export.

## Quick Start

1. Install the plugin:

```sh
dsh plugin --profile web add dsh-legal-clause
```

### Try this first after install

> 我有一份 10 条的保密协议文本，帮我拆成条款树，看看 12 项关键条款缺哪几项。

*(Bundled sample: `samples/quickstart/input/synthetic-nda-2026.txt`)*


2. Minimal configuration (`cordis.patch.yml`, requires host `tools` and `storageDomain` services):

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

3. Verify with the bundled sample, or try a stateless read-only first prompt in chat (*"Use `legal_coverage_check` to check whether this contract text covers confidentiality, liability, and dispute resolution"*):

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Format note**: Accepts **UTF-8 plain-text contracts** (does not parse `.pdf` directly — extract or convert PDFs to text first).

Uninstall with `dsh plugin --profile web remove dsh-legal-clause`.

## Core Capabilities

- **Clause Tree Parsing & Persistence**: `legal_clause_tree` splits numbered lines into a hierarchy, maps nodes to 12 keys or `unresolved`, and persists records in the `legal_clause` v1 `contracts` table (fail-closed with `E_CLAUSE_TREE_INVALID`).
- **Built-In 12-Key & Custom Playbooks**: Ships with 12 keys across Risk (`confidentiality`, `liability`, `indemnity`), Control (`termination`, `assignment`, `governing_law`, `dispute`), Commercial (`payment`, `price_adjustment`, `ip`), and Performance (`warranty`, `data_protection`), plus `legal_playbook_register` for custom versioned playbooks.
- **Numbering Integrity & Stateless Coverage**: `legal_clause_integrity` detects duplicates, gaps, out-of-order clauses, and numbers >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` checks plain text without writing to storage.
- **Verifiable JSON Export**: `legal_export_tree` writes `exports/<contract_id>.json` with `sha256` and strict `[A-Za-z0-9._-]{1,120}` filename checks.

## How It Works

![dsh-legal-clause workflow diagram](docs/assets/dsh-legal-clause-flow-v5-light.svg)

Plain UTF-8 contract text is parsed into a numbered clause tree, checked against the active playbook and numbering integrity rules, optionally stored in the local `legal_clause` domain, and exported to JSON on demand.

![dsh-legal-clause quickstart terminal output](docs/assets/quickstart.png)

## Commands, Tools & UI

This is a host-only tool plugin with no slash commands, web routes, or client UI slots. It registers 7 tools:

| Tool | Risk Level | Description |
|---|---|---|
| `legal_playbook` | R0 read-only | Returns the built-in 12-key playbook |
| `legal_clause_tree` | R1 local write | Parses numbered clauses, maps keys, and stores in `contracts` |
| `legal_playbook_register` | R1 local write | Registers a custom versioned playbook in `playbooks` |
| `legal_playbook_check` | R0 read-only | Evaluates `present`, `missing`, and `coverage` for a stored contract |
| `legal_export_tree` | R1 local write | Exports a clause tree to `exports/<contract_id>.json` with `sha256` |
| `legal_clause_integrity` | R0 read-only | Checks duplicate, missing, out-of-order, and out-of-range clause numbers |
| `legal_coverage_check` | R0 read-only | Runs stateless playbook coverage on plain contract text |

See [docs/configuration.md](docs/configuration.md) for parameters and error codes.

## Configuration

No Schemastery configuration keys are required. Use `DSH_CLAUSE_HOME` (default `$DSH_HOME/storages/dsh-legal-clause`) and `DSH_HOME` to control storage and export paths. See [docs/configuration.md](docs/configuration.md) for the full reference.

## Security Boundaries, Permissions & Known Limitations

- **Local-Only & Zero Network**: Makes no network or LLM calls; writes only inside `DSH_CLAUSE_HOME` and the `legal_clause` storage domain without modifying original files.
- **Input Constraints**: Accepts UTF-8 plain text only (recommended ≤1 MB) and does not parse PDF or DOCX binaries directly.
- **Review Scope**: Deterministic structural and keyword mapping only; results assist legal review and are not legal advice.

## Compatibility

| Dimension | Requirement |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Host Services | `tools`, `storageDomain` |
| Runtime Dependencies | `fflate 0.8.4`, `zod 4.6.6` |

## Extensions & Advanced Usage

- **Custom Domain Playbooks**: Register versioned playbooks for procurement, SaaS, or privacy contracts via `legal_playbook_register`, then re-check stored contracts with `legal_playbook_check`.
- **Stateless Pre-Checks**: Run `legal_clause_integrity` and `legal_coverage_check` before persisting contracts to catch numbering errors early.

## FAQ

**Are clauses that do not match the 12 built-in keys dropped?**  
No. They remain in the parsed tree and are listed under `unresolved` for manual review.

**Why does `legal_clause_integrity` raise `E_CLAUSE_NUMBER_RANGE`?**  
Clause numbers above 5000 are rejected to prevent years (such as `2026.`) or numeric amounts at line starts from being misread as clause IDs.

**How do I isolate storage during testing?**  
Point `DSH_CLAUSE_HOME` or `DSH_HOME` to a temporary directory before running tests.

## Ecosystem & Interoperability

- Uses the `legal_*` tool namespace and an isolated `legal_clause` (v1) storage domain. Works alongside [dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake), [dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite), and [dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance).
- See [docs/family.md](docs/family.md) for the full 99-plugin PerryLink DSH catalog.

## Development & License

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

`pnpm run check` runs `lint`, `typecheck`, `test`, and `gate:sku10`. Licensed under [Apache License 2.0](LICENSE) (see also `NOTICE` and `THIRD-PARTY-NOTICES`). Community plugin, not affiliated with DeepSeek.

<!-- automd:footer -->
<!-- /automd:footer -->
