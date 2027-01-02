# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Apenas armazenamento local, zero rede

![Cartão de resultado dsh-legal-clause](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Visão geral

`dsh-legal-clause` é um plugin local para DeepSeek Harness que converte contratos em texto simples numerado em árvore de cláusulas, mapeia contra um Playbook embutido de 12 chaves (ou Playbooks versionados próprios), aponta cláusulas ausentes, não classificadas (`unresolved`) e falhas de numeração, e exporta JSON com SHA-256 além de incluir motor de 28 regras para contratos de transferência de tecnologia.

## Início rápido

1. Instale o plugin:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Valide com a amostra incluída:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Nota de formato**: Aceita texto simples UTF-8 (converta PDFs para texto antes). Desinstalar: `dsh plugin --profile web remove dsh-legal-clause`.

## Recursos principais

- **Árvore de cláusulas e persistência**: `legal_clause_tree` organiza cláusulas numeradas e persiste no domínio local `legal_clause` (`E_CLAUSE_TREE_INVALID`).
- **Playbook de 12 chaves e personalizados**: Cobre Risco, Controle, Comercial e Execução, além de registro versionado via `legal_playbook_register`.
- **Integridade de numeração e cobertura sem estado**: `legal_clause_integrity` detecta duplicatas, saltos, fora de ordem e >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` avalia sem gravar em disco.
- **Exportação JSON verificável**: `legal_export_tree` grava `exports/<contract_id>.json` com `sha256`.

## Como funciona

![Diagrama de fluxo dsh-legal-clause](docs/assets/dsh-legal-clause-flow-v5-light.svg)

O texto UTF-8 é convertido em árvore numerada, verificado contra o Playbook e regras de numeração, e opcionalmente salvo ou exportado em JSON localmente.

![Saída quickstart dsh-legal-clause](docs/assets/quickstart.png)

## Comandos, ferramentas e interface

Registra 7 ferramentas locais:

| Ferramenta | Risco | Descrição |
|---|---|---|
| `legal_playbook` | R0 somente leitura | Retorna o Playbook padrão de 12 chaves |
| `legal_clause_tree` | R1 escrita local | Analisa cláusulas numeradas e grava em `contracts` |
| `legal_playbook_register` | R1 escrita local | Registra Playbook customizado versionado |
| `legal_playbook_check` | R0 somente leitura | Avalia `present`, `missing` e `coverage` de contrato salvo |
| `legal_export_tree` | R1 escrita local | Exporta `exports/<contract_id>.json` com `sha256` |
| `legal_clause_integrity` | R0 somente leitura | Verifica duplicatas, saltos, ordem e limites |
| `legal_coverage_check` | R0 somente leitura | Cobertura sem estado sobre texto simples |

Veja todos os parâmetros em [docs/configuration.md](docs/configuration.md).

## Configuração

Nenhuma chave Schemastery obrigatória. Use `DSH_CLAUSE_HOME` e `DSH_HOME` para controlar caminhos de armazenamento. Veja [docs/configuration.md](docs/configuration.md).

## Limites de segurança, permissões e limitações conhecidas

- **Somente local e zero rede**: Sem chamadas de rede ou LLM; grava apenas em `DSH_CLAUSE_HOME` e `legal_clause`.
- **Escopo**: Apenas texto simples UTF-8 (recomendado ≤1 MB); apoia revisão jurídica sem substituir advogado.

## Compatibilidade

| Dimensão | Requisito |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (adaptado ao modo PTC `0.4.1-alpha.1`) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Serviços host | `tools`, `storageDomain` |
| Dependências runtime | `fflate 0.8.4`, `zod 4.6.6` |

## Extensões e uso avançado

- **Playbooks por domínio**: Cadastre listas específicas com `legal_playbook_register` e reavalie contratos.
- **Pré-checagem sem estado**: Rode `legal_clause_integrity` e `legal_coverage_check` antes de persistir.

## Perguntas frequentes

**Cláusulas fora das 12 chaves são descartadas?**
Não. Permanecem na árvore sob `unresolved`.

**Por que ocorre `E_CLAUSE_NUMBER_RANGE`?**
Números acima de 5000 são rejeitados para evitar confundir anos no início da linha (`2026.`) com cláusulas.

## Ecossistema e interoperabilidade

Usa o namespace `legal_*` e domínio `legal_clause` (v1), operando junto com `dsh-legal-intake`, `dsh-contract-suite` e `dsh-contract-stance`. Catálogo em [docs/family.md](docs/family.md).

## Desenvolvimento e licença

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

Licenciado sob [Apache License 2.0](LICENSE).
