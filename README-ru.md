# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (адаптировано к PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Только локальное хранилище, без сети

![Карточка инструмента dsh-legal-clause](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Обзор

`dsh-legal-clause` — локальный плагин DeepSeek Harness для разбора нумерованных текстовых договоров в дерево пунктов, сопоставления со встроенным Playbook из 12 ключей (или пользовательскими версиями), выявления пропущенных/нераспознанных (`unresolved`) пунктов и ошибок нумерации, а также экспорта JSON с SHA-256 и движка из 28 правил для договоров трансфера технологий.

## Быстрый старт

1. Установите плагин:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Проверьте на встроенном примере:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Формат**: Принимает только обычный текст UTF-8 (PDF нужно предварительно преобразовать в текст). Удаление: `dsh plugin --profile web remove dsh-legal-clause`.

## Основные возможности

- **Дерево пунктов и сохранение**: `legal_clause_tree` разбирает иерархию и сохраняет в локальный домен `legal_clause` (`E_CLAUSE_TREE_INVALID`).
- **Встроенный 12-ключевой и пользовательские Playbook**: Охватывает риски, контроль, коммерцию и исполнение, плюс регистрация версий через `legal_playbook_register`.
- **Целостность нумерации и проверка без сохранения**: `legal_clause_integrity` ищет дубликаты, пропуски, сбои порядка и >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` проверяет текст без записи.
- **Проверяемый экспорт JSON**: `legal_export_tree` записывает `exports/<contract_id>.json` с `sha256`.

## Как это работает

![Схема работы dsh-legal-clause](docs/assets/dsh-legal-clause-flow-v5-light.svg)

Текст UTF-8 разбивается в дерево пунктов, проверяется по Playbook и правилам нумерации, сохраняется в локальный домен `legal_clause` и при необходимости экспортируется в JSON.

![Вывод quickstart dsh-legal-clause](docs/assets/quickstart.png)

## Команды, инструменты и интерфейс

Регистрирует 7 локальных инструментов:

| Инструмент | Риск | Описание |
|---|---|---|
| `legal_playbook` | R0 только чтение | Возвращает встроенный Playbook на 12 ключей |
| `legal_clause_tree` | R1 локальная запись | Разбирает пункты и сохраняет в `contracts` |
| `legal_playbook_register` | R1 локальная запись | Регистрирует пользовательский Playbook |
| `legal_playbook_check` | R0 только чтение | Проверяет `present`, `missing`, `coverage` сохранённого договора |
| `legal_export_tree` | R1 локальная запись | Экспортирует `exports/<contract_id>.json` с `sha256` |
| `legal_clause_integrity` | R0 только чтение | Проверяет дубликаты, пропуски, порядок и границы |
| `legal_coverage_check` | R0 только чтение | Проверка покрытия без сохранения |

См. [docs/configuration.md](docs/configuration.md) для всех параметров и кодов ошибок.

## Конфигурация

Ключи Schemastery не требуются. Пути задаются через `DSH_CLAUSE_HOME` и `DSH_HOME`. Подробнее в [docs/configuration.md](docs/configuration.md).

## Границы безопасности, права и известные ограничения

- **Только локально и без сети**: Без сетевых запросов и вызовов LLM; запись ограничена `DSH_CLAUSE_HOME` и `legal_clause`.
- **Границы**: Только UTF-8 текст (рекомендуется ≤1 МБ); вспомогательный инструмент, не юридическая консультация.

## Совместимость

| Параметр | Требование |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (адаптировано к PTC `0.4.1-alpha.1`) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Сервисы хоста | `tools`, `storageDomain` |
| Зависимости runtime | `fflate 0.8.4`, `zod 4.6.6` |

## Расширения и продвинутое использование

- **Отраслевые Playbook**: Регистрируйте собственные версии через `legal_playbook_register`.
- **Предварительная проверка**: Запускайте `legal_clause_integrity` и `legal_coverage_check` до сохранения.

## Часто задаваемые вопросы

**Теряются ли пункты, не попавшие в 12 ключей?**
Нет, они сохраняются в дереве в разделе `unresolved`.

**Почему возникает `E_CLAUSE_NUMBER_RANGE`?**
Номера >5000 отклоняются, чтобы годы в начале строки (`2026.`) не принимались за пункты.

## Экосистема и совместимость

Использует пространство имён `legal_*` и домен `legal_clause` (v1), совместим с `dsh-legal-intake`, `dsh-contract-suite` и `dsh-contract-stance`. Каталог: [docs/family.md](docs/family.md).

## Разработка и лицензия

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

Лицензия [Apache License 2.0](LICENSE).
