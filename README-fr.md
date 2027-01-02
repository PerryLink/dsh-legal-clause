# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Stockage local uniquement, zéro réseau

![Carte outil dsh-legal-clause](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Présentation

`dsh-legal-clause` est un plugin local DeepSeek Harness qui analyse les contrats texte brut numérotés en arbre de clauses, les compare à un Playbook intégré de 12 clés (ou personnalisé), signale les clauses manquantes, non classées (`unresolved`) et anomalies de numérotation, et fournit un export JSON avec SHA-256 ainsi qu'un moteur de 28 règles pour les contrats de transfert technologique.

## Démarrage rapide

1. Installez le plugin :

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Vérifiez avec l'échantillon inclus :

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Format** : Accepte uniquement du texte brut UTF-8 (convertissez les PDF en texte au préalable). Désinstallation : `dsh plugin --profile web remove dsh-legal-clause`.

## Fonctionnalités clés

- **Arbre de clauses et persistance** : `legal_clause_tree` structure les clauses numérotées et les enregistre dans le domaine local `legal_clause` (`E_CLAUSE_TREE_INVALID`).
- **Playbook 12 clés et personnalisés** : Couvre Risque, Contrôle, Commercial et Exécution, plus enregistrement versionné via `legal_playbook_register`.
- **Intégrité de numérotation et couverture sans état** : `legal_clause_integrity` repère doublons, trous, désordres et >5000 (`E_CLAUSE_NUMBER_RANGE`) ; `legal_coverage_check` contrôle sans écrire.
- **Export JSON vérifiable** : `legal_export_tree` écrit `exports/<contract_id>.json` avec `sha256`.

## Fonctionnement

![Diagramme de flux dsh-legal-clause](docs/assets/dsh-legal-clause-flow-v5-light.svg)

Le texte UTF-8 est découpé en arbre numéroté, évalué face au Playbook actif et aux règles de numérotation, puis stocké dans `legal_clause` ou exporté en JSON localement.

![Sortie quickstart dsh-legal-clause](docs/assets/quickstart.png)

## Commandes, outils et interface

Enregistre 7 outils locaux :

| Outil | Risque | Description |
|---|---|---|
| `legal_playbook` | R0 lecture seule | Retourne le Playbook intégré à 12 clés |
| `legal_clause_tree` | R1 écriture locale | Analyse les clauses et enregistre dans `contracts` |
| `legal_playbook_register` | R1 écriture locale | Enregistre un Playbook personnalisé versionné |
| `legal_playbook_check` | R0 lecture seule | Évalue `present`, `missing` et `coverage` d'un contrat stocké |
| `legal_export_tree` | R1 écriture locale | Exporte `exports/<contract_id>.json` avec `sha256` |
| `legal_clause_integrity` | R0 lecture seule | Vérifie doublons, sauts, ordre et bornes |
| `legal_coverage_check` | R0 lecture seule | Couverture sans état sur texte brut |

Référence complète dans [docs/configuration.md](docs/configuration.md).

## Configuration

Aucune clé Schemastery requise. Utilisez `DSH_CLAUSE_HOME` et `DSH_HOME` pour configurer les chemins locaux. Voir [docs/configuration.md](docs/configuration.md).

## Limites de sécurité, permissions et limitations connues

- **Local et zéro réseau** : Aucun appel réseau ni LLM ; écriture limitée à `DSH_CLAUSE_HOME` et `legal_clause`.
- **Périmètre** : Texte brut UTF-8 uniquement (recommandé ≤1 Mo) ; aide à la revue, ne remplace pas un avocat.

## Compatibilité

| Dimension | Exigence |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC `0.4.1-alpha.1`) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Services hôte | `tools`, `storageDomain` |
| Dépendances runtime | `fflate 0.8.4`, `zod 4.6.6` |

## Extensions et usage avancé

- **Playbooks métiers** : Enregistrez vos référentiels versionnés avec `legal_playbook_register`.
- **Pré-contrôles sans état** : Exécutez `legal_clause_integrity` et `legal_coverage_check` avant persistance.

## FAQ

**Les clauses hors des 12 clés sont-elles supprimées ?**
Non, elles restent dans l'arbre sous `unresolved`.

**Pourquoi `E_CLAUSE_NUMBER_RANGE` survient-elle ?**
Les numéros >5000 sont rejetés afin d'éviter de confondre une année en début de ligne (`2026.`) avec une clause.

## Écosystème et interopérabilité

Utilise l'espace `legal_*` et le domaine `legal_clause` (v1), en synergie avec `dsh-legal-intake`, `dsh-contract-suite` et `dsh-contract-stance`. Catalogue dans [docs/family.md](docs/family.md).

## Développement et licence

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

Licence [Apache License 2.0](LICENSE).
