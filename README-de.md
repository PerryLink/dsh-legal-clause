# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Nur lokaler Speicher, kein Netzwerk

![dsh-legal-clause Tool-Karte](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Überblick

`dsh-legal-clause` ist ein lokales DeepSeek-Harness-Plugin zum Zerlegen nummerierter Klartextverträge in einen Klauselbaum, Abgleich mit einem eingebauten 12-Schlüssel-Playbook (oder eigenen versionierten Playbooks), Prüfung auf fehlende/unklassifizierte (`unresolved`) Klauseln und Nummerierungsfehler sowie SHA-256-JSON-Export und einer 28-Regel-Engine für Technologietransfer-Verträge.

## Schnellstart

1. Plugin installieren:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Mitgeliefertes Beispiel prüfen:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Formathinweis**: Akzeptiert UTF-8-Klartext (PDFs vorab in Text umwandeln). Deinstallation: `dsh plugin --profile web remove dsh-legal-clause`.

## Kernfunktionen

- **Klauselbaum & Persistenz**: `legal_clause_tree` parst nummerierte Abschnitte und speichert sie lokal in `legal_clause` (`E_CLAUSE_TREE_INVALID`).
- **12-Schlüssel- & eigene Playbooks**: Deckt Risiko, Kontrolle, Kommerz und Leistung ab und unterstützt eigene Versionen per `legal_playbook_register`.
- **Nummerierungsintegrität & zustandslose Prüfung**: `legal_clause_integrity` erkennt Duplikate, Lücken, Reihenfolgefehler und >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` prüft ohne Speicherung.
- **Prüfbarer JSON-Export**: `legal_export_tree` schreibt `exports/<contract_id>.json` inklusive `sha256`.

## Funktionsweise

![dsh-legal-clause Ablaufdiagramm](docs/assets/dsh-legal-clause-flow-v5-light.svg)

UTF-8-Vertragstext wird in einen nummerierten Baum zerlegt, gegen Playbook und Nummerierungsregeln geprüft und lokal gespeichert oder als JSON exportiert.

![dsh-legal-clause Schnellstart-Ausgabe](docs/assets/quickstart.png)

## Befehle, Tools und Oberfläche

Registriert 7 lokale Tools:

| Tool | Risiko | Beschreibung |
|---|---|---|
| `legal_playbook` | R0 nur lesen | Gibt das eingebaute 12-Schlüssel-Playbook zurück |
| `legal_clause_tree` | R1 lokal schreiben | Parst Klauseln und speichert in `contracts` |
| `legal_playbook_register` | R1 lokal schreiben | Registriert ein eigenes versioniertes Playbook |
| `legal_playbook_check` | R0 nur lesen | Prüft `present`, `missing` und `coverage` gespeicherter Verträge |
| `legal_export_tree` | R1 lokal schreiben | Exportiert `exports/<contract_id>.json` mit `sha256` |
| `legal_clause_integrity` | R0 nur lesen | Prüft Duplikate, Lücken, Reihenfolge und Grenzen |
| `legal_coverage_check` | R0 nur lesen | Zustandslose Playbook-Prüfung auf Klartext |

Vollständige Referenz in [docs/configuration.md](docs/configuration.md).

## Konfiguration

Keine Schemastery-Schlüssel erforderlich. Pfade werden über `DSH_CLAUSE_HOME` und `DSH_HOME` gesteuert. Siehe [docs/configuration.md](docs/configuration.md).

## Sicherheitsgrenzen, Berechtigungen und bekannte Einschränkungen

- **Rein lokal & kein Netzwerk**: Keine Netzwerk- oder Modellaufrufe; schreibt ausschließlich in `DSH_CLAUSE_HOME` und `legal_clause`.
- **Grenzen**: Nur UTF-8-Klartext (empfohlen ≤1 MB); unterstützt die Prüfung, ersetzt keine Rechtsberatung.

## Kompatibilität

| Dimension | Anforderung |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (angepasst an PTC `0.4.1-alpha.1`) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Host-Dienste | `tools`, `storageDomain` |
| Laufzeitabhängigkeiten | `fflate 0.8.4`, `zod 4.6.6` |

## Erweiterungen und fortgeschrittene Nutzung

- **Domänen-Playbooks**: Mit `legal_playbook_register` branchenspezifische Listen versionieren.
- **Zustandslose Vorprüfung**: `legal_clause_integrity` und `legal_coverage_check` vor dem Speichern nutzen.

## FAQ

**Gehen Klauseln außerhalb der 12 Schlüssel verloren?**
Nein, sie bleiben unter `unresolved` im Baum erhalten.

**Warum erscheint `E_CLAUSE_NUMBER_RANGE`?**
Nummern >5000 werden abgewiesen, damit Jahreszahlen am Zeilenanfang (`2026.`) nicht als Klauselnummer gelten.

## Ökosystem und Interoperabilität

Nutzt den Namensraum `legal_*` und die Speicherdomäne `legal_clause` (v1); kompatibel mit `dsh-legal-intake`, `dsh-contract-suite` und `dsh-contract-stance`. Katalog in [docs/family.md](docs/family.md).

## Entwicklung und Lizenz

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

Lizenziert unter [Apache License 2.0](LICENSE).
