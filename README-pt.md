# dsh-legal-clause

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) · [English](README-en.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25` · Local storage only, no network calls, no model calls
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Downloads acumulados no npm: **7,107** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-legal-clause); contagem bruta do npm incl. CI/espelhos/bots)
<!-- /automd:npm-downloads -->

![dsh-legal-clause tool result card screenshot](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Visão geral

`dsh-legal-clause` é um plugin local de análise de árvore de cláusulas contratuais e cobertura de playbook para DeepSeek Harness. Ele divide contratos numerados em texto simples (`1.`, `1.2`, `1)`) em uma árvore estruturada de cláusulas, mapeia cláusulas para um playbook integrado de 12 chaves (ou playbooks versionados personalizados), relata cláusulas ausentes/não resolvidas e problemas de integridade de numeração, e armazena resultados no domínio local `legal_clause` com exportação JSON SHA-256.

## Início rápido

1. Instale o plugin:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Configuração mínima (`cordis.patch.yml`, requer serviços do host `tools` e `storageDomain`):

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

3. Verifique com a amostra incluída:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

Desinstale com `dsh plugin --profile web remove dsh-legal-clause`.

## Recursos principais

- **Análise e persistência de árvore de cláusulas**: `legal_clause_tree` divide linhas numeradas em uma hierarquia, mapeia nós para 12 chaves ou `unresolved` e persiste registros na tabela `contracts` do domínio `legal_clause` v1 (fail-closed com `E_CLAUSE_TREE_INVALID`).
- **Playbook integrado de 12 chaves e personalizados**: Inclui 12 chaves em Risco (`confidentiality`, `liability`, `indemnity`), Controle (`termination`, `assignment`, `governing_law`, `dispute`), Comercial (`payment`, `price_adjustment`, `ip`) e Desempenho (`warranty`, `data_protection`), mais `legal_playbook_register` para playbooks versionados personalizados.
- **Integridade de numeração e cobertura stateless**: `legal_clause_integrity` detecta duplicatas, lacunas, cláusulas fora de ordem e números >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` verifica texto simples sem gravar no armazenamento.
- **Exportação JSON verificável**: `legal_export_tree` grava `exports/<contract_id>.json` com `sha256` e verificações estritas de nome `[A-Za-z0-9._-]{1,120}`.

## Como funciona

![dsh-legal-clause workflow diagram](docs/assets/dsh-legal-clause-flow-v5-light.svg)

O texto simples UTF-8 do contrato é analisado em uma árvore numerada de cláusulas, verificado contra o playbook ativo e regras de integridade de numeração, armazenado opcionalmente no domínio local `legal_clause` e exportado para JSON sob demanda.

![dsh-legal-clause quickstart terminal output](docs/assets/quickstart.png)

## Comandos, ferramentas e interface

Este é um plugin de ferramentas exclusivo do host, sem comandos slash, rotas web ou slots de UI do cliente. Ele registra 7 ferramentas:

| Ferramenta | Nível de risco | Descrição |
|---|---|---|
| `legal_playbook` | R0 somente leitura | Retorna o playbook integrado de 12 chaves |
| `legal_clause_tree` | R1 escrita local | Analisa cláusulas numeradas, mapeia chaves e armazena em `contracts` |
| `legal_playbook_register` | R1 escrita local | Registra um playbook versionado personalizado em `playbooks` |
| `legal_playbook_check` | R0 somente leitura | Avalia `present`, `missing` e `coverage` para um contrato armazenado |
| `legal_export_tree` | R1 escrita local | Exporta uma árvore de cláusulas para `exports/<contract_id>.json` com `sha256` |
| `legal_clause_integrity` | R0 somente leitura | Verifica números de cláusula duplicados, ausentes, fora de ordem e fora do intervalo |
| `legal_coverage_check` | R0 somente leitura | Executa verificação de cobertura de playbook stateless em texto contratual simples |

Veja [docs/configuration.md](docs/configuration.md) para parâmetros e códigos de erro.

## Configuração

Nenhuma chave de configuração Schemastery é necessária. Use `DSH_CLAUSE_HOME` (padrão `$DSH_HOME/storages/dsh-legal-clause`) e `DSH_HOME` para controlar os caminhos de armazenamento e exportação. Veja [docs/configuration.md](docs/configuration.md) para a referência completa.

## Limites de segurança, permissões e limitações conhecidas

- **Somente local e zero rede**: Não faz chamadas de rede nem LLM; grava apenas dentro de `DSH_CLAUSE_HOME` e do domínio de armazenamento `legal_clause` sem modificar arquivos originais.
- **Restrições de entrada**: Aceita apenas texto simples UTF-8 (recomendado ≤1 MB) e não analisa diretamente binários PDF ou DOCX.
- **Escopo de revisão**: Apenas mapeamento estrutural e por palavras-chave determinístico; os resultados auxiliam a revisão jurídica e não constituem aconselhamento jurídico.

## Compatibilidade

| Dimensão | Requisito |
|---|---|
| DeepSeek Harness | `>=0.4.0-alpha.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25` |
| Serviços do host | `tools`, `storageDomain` |
| Dependências de execução | `fflate 0.8.4`, `zod 4.6.6` |

## Extensões e uso avançado

- **Playbooks de domínio personalizados**: Registre playbooks versionados para contratos de compras, SaaS ou privacidade via `legal_playbook_register` e reavalie contratos armazenados com `legal_playbook_check`.
- **Pré-verificações stateless**: Execute `legal_clause_integrity` e `legal_coverage_check` antes de persistir contratos para capturar erros de numeração cedo.

## Perguntas frequentes

**Cláusulas que não correspondem às 12 chaves integradas são descartadas?**  
Não. Elas permanecem na árvore analisada e são listadas em `unresolved` para revisão manual.

**Por que `legal_clause_integrity` gera `E_CLAUSE_NUMBER_RANGE`?**  
Números de cláusula acima de 5000 são rejeitados para evitar que anos (como `2026.`) ou valores numéricos no início de linhas sejam lidos incorretamente como IDs de cláusula.

**Como isolo o armazenamento durante testes?**  
Aponte `DSH_CLAUSE_HOME` ou `DSH_HOME` para um diretório temporário antes de executar testes.

## Ecossistema e interoperabilidade

- Usa o namespace de ferramentas `legal_*` e um domínio de armazenamento isolado `legal_clause` (v1). Funciona junto com [dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake), [dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite) e [dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance).
- Veja [docs/family.md](docs/family.md) para o catálogo completo de 99 plugins PerryLink DSH.

## Desenvolvimento e licença

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

`pnpm run check` executa `lint`, `typecheck`, `test` e `gate:sku10`. Licenciado sob [Apache License 2.0](LICENSE) (veja também `NOTICE` e `THIRD-PARTY-NOTICES`). Plugin comunitário, não afiliado à DeepSeek.

<!-- automd:footer -->
<!-- /automd:footer -->
