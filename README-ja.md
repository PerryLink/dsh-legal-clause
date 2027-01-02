# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） · Node `^24.22.3 || >=26.13.1` · ローカル保存のみ・外部通信ゼロ

![dsh-legal-clause ツールカード](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## 概要

`dsh-legal-clause` は DeepSeek Harness 向けのローカル契約条項ツリー解析および Playbook カバレッジ検査プラグインです。UTF-8 プレーンテキスト契約書を番号付き条項ツリーに分解し、内蔵 12 キー Playbook またはカスタム Playbook と照合して欠落・未分類（`unresolved`）・番号不整合を検出し、SHA-256 付き JSON 出力と技術移転契約 28 ルールエンジンを提供します。

## クイックスタート

1. プラグインをインストールします：

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. 同梱サンプルで検証します：

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **形式の注意**：UTF-8 プレーンテキストのみ受け付けます（PDF は事前にテキスト変換してください）。アンインストール：`dsh plugin --profile web remove dsh-legal-clause`。

## 主な機能

- **条項ツリー解析と永続化**：`legal_clause_tree` が階層を解析しローカル `legal_clause` ドメイン `contracts` テーブルへ保存します（`E_CLAUSE_TREE_INVALID`）。
- **内蔵 12 キー＆カスタム Playbook**：リスク・統制・商務・履行の 12 キーに加え、`legal_playbook_register` で独自バージョンを登録可能です。
- **番号整合性とステートレス検査**：`legal_clause_integrity` が重複・欠番・順不同・5000 超（`E_CLAUSE_NUMBER_RANGE`）を検出し、`legal_coverage_check` が保存なしで網羅率を確認します。
- **検証可能 JSON 出力と技術移転レビュー**：`legal_export_tree` が `sha256` 付き JSON を出力し、`reviewTechTransferContract` が 4 類型 28 ルールを評価します。

## 仕組み

![dsh-legal-clause ワークフロー図](docs/assets/dsh-legal-clause-flow-v5-light.svg)

UTF-8 契約テキストを条項ツリーへ分解し、Playbook 照合と番号整合性チェックを実行して `legal_clause` ストレージへ保存・JSON 出力します。

![dsh-legal-clause クイックスタート出力](docs/assets/quickstart.png)

## コマンド・ツール・UI

7 つのローカルツールを登録します：

| ツール | リスク | 説明 |
|---|---|---|
| `legal_playbook` | R0 読取専用 | 内蔵 12 キー Playbook を参照 |
| `legal_clause_tree` | R1 ローカル書込 | 条項ツリーを解析し `contracts` に保存 |
| `legal_playbook_register` | R1 ローカル書込 | カスタム版 Playbook を登録 |
| `legal_playbook_check` | R0 読取専用 | 保存済み契約の `present` / `missing` / `coverage` を評価 |
| `legal_export_tree` | R1 ローカル書込 | `exports/<contract_id>.json` を `sha256` 付きで出力 |
| `legal_clause_integrity` | R0 読取専用 | 重複・欠番・順不同・範囲外番号を検査 |
| `legal_coverage_check` | R0 読取専用 | プレーンテキストのステートレス網羅性検査 |

詳細は [docs/configuration.md](docs/configuration.md) を参照してください。

## 設定

Schemastery 設定キーは不要です。保存先は環境変数 `DSH_CLAUSE_HOME` と `DSH_HOME` で制御できます。詳細は [docs/configuration.md](docs/configuration.md) をご覧ください。

## セキュリティ境界・権限・既知の制限

- **完全ローカル・外部通信ゼロ**：ネットワーク通信やモデル呼び出しを行わず、`DSH_CLAUSE_HOME` と `legal_clause` ドメインのみに書き込みます。
- **入力と範囲**：UTF-8 プレーンテキストのみ対応（推奨 ≤1 MB）。法的助言の代替ではありません。

## 互換性

| 項目 | 要件 |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` PTC デフォルトモード対応） |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| ホストサービス | `tools`、`storageDomain` |
| ランタイム依存 | `fflate 0.8.4`、`zod 4.6.6` |

## 拡張と応用

- **業界別 Playbook 登録**：`legal_playbook_register` で調達・SaaS 向け基準を版管理できます。
- **事前チェック**：保存前に `legal_clause_integrity` と `legal_coverage_check` で形式異常を検出できます。

## FAQ

**12 キーに一致しない条項は破棄されますか？**
いいえ。すべて `unresolved` としてツリーに保持されます。

**`E_CLAUSE_NUMBER_RANGE` が出る理由は？**
行頭の西暦（`2026.` 等）誤認を防ぐため 5000 超の条項番号を拒否します。

## エコシステムと相互運用

`legal_*` 名前空間と独立 `legal_clause` ドメインを使用し、`dsh-legal-intake`、`dsh-contract-suite`、`dsh-contract-stance` と連携します。一覧は [docs/family.md](docs/family.md) を参照してください。

## 開発とライセンス

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

ライセンスは [Apache License 2.0](LICENSE) です。
