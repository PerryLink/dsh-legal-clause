# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado a PTC `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Solo almacenamiento local, cero red

![Tarjeta de resultado dsh-legal-clause](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Descripción general

`dsh-legal-clause` es un complemento local para DeepSeek Harness que analiza contratos en texto plano numerado en un árbol de cláusulas, los asigna a un Playbook integrado de 12 claves (o versiones personalizadas), informa cláusulas faltantes, no clasificadas (`unresolved`) y errores de numeración, y ofrece exportación JSON con SHA-256 más un motor de 28 reglas para contratos de transferencia tecnológica.

## Inicio rápido

1. Instala el complemento:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Verifica con la muestra incluida:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **Nota de formato**: Acepta texto plano UTF-8 (convierte los PDF a texto primero). Desinstalar: `dsh plugin --profile web remove dsh-legal-clause`.

## Capacidades principales

- **Árbol de cláusulas y persistencia**: `legal_clause_tree` descompone cláusulas numeradas y las guarda en el dominio local `legal_clause` (`E_CLAUSE_TREE_INVALID`).
- **Playbook de 12 claves y personalizados**: Cubre Riesgo, Control, Comercial y Ejecución, además de registro versionado vía `legal_playbook_register`.
- **Integridad de numeración y cobertura sin estado**: `legal_clause_integrity` detecta duplicados, saltos, desorden y números >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` evalúa texto sin escribir en disco.
- **Exportación JSON verificable**: `legal_export_tree` genera `exports/<contract_id>.json` con `sha256`.

## Cómo funciona

![Diagrama de flujo dsh-legal-clause](docs/assets/dsh-legal-clause-flow-v5-light.svg)

El texto UTF-8 se transforma en árbol numerado, se contrasta con el Playbook activo y reglas de numeración, y se guarda o exporta en JSON localmente.

![Salida quickstart dsh-legal-clause](docs/assets/quickstart.png)

## Comandos, herramientas e interfaz

Registra 7 herramientas locales:

| Herramienta | Riesgo | Descripción |
|---|---|---|
| `legal_playbook` | R0 solo lectura | Devuelve el Playbook integrado de 12 claves |
| `legal_clause_tree` | R1 escritura local | Analiza cláusulas numeradas y guarda en `contracts` |
| `legal_playbook_register` | R1 escritura local | Registra un Playbook personalizado versionado |
| `legal_playbook_check` | R0 solo lectura | Evalúa `present`, `missing` y `coverage` de un contrato guardado |
| `legal_export_tree` | R1 escritura local | Exporta `exports/<contract_id>.json` con `sha256` |
| `legal_clause_integrity` | R0 solo lectura | Comprueba duplicados, saltos, desorden y límites |
| `legal_coverage_check` | R0 solo lectura | Cobertura sin estado sobre texto plano |

Consulta [docs/configuration.md](docs/configuration.md) para parámetros y códigos de error.

## Configuración

No requiere claves Schemastery. Usa `DSH_CLAUSE_HOME` y `DSH_HOME` para definir rutas de almacenamiento y exportación. Consulta [docs/configuration.md](docs/configuration.md).

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo local y sin red**: Sin llamadas de red ni LLM; escribe solo dentro de `DSH_CLAUSE_HOME` y `legal_clause`.
- **Alcance**: Solo texto plano UTF-8 (recomendado ≤1 MB); asiste la revisión legal pero no sustituye asesoramiento jurídico.

## Compatibilidad

| Dimensión | Requisito |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (adaptado a PTC `0.4.1-alpha.1`) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| Servicios host | `tools`, `storageDomain` |
| Dependencias runtime | `fflate 0.8.4`, `zod 4.6.6` |

## Extensiones y uso avanzado

- **Playbooks por dominio**: Registra listas específicas con `legal_playbook_register` y reevalúa contratos almacenados.
- **Preverificación sin estado**: Ejecuta `legal_clause_integrity` y `legal_coverage_check` antes de persistir.

## Preguntas frecuentes

**¿Se pierden las cláusulas que no coinciden con las 12 claves?**
No. Permanecen en el árbol bajo `unresolved`.

**¿Por qué aparece `E_CLAUSE_NUMBER_RANGE`?**
Se rechazan números >5000 para evitar confundir años al inicio de línea (como `2026.`) con cláusulas.

## Ecosistema e interoperabilidad

Usa el espacio `legal_*` y el dominio `legal_clause` (v1), integrándose con `dsh-legal-intake`, `dsh-contract-suite` y `dsh-contract-stance`. Catálogo en [docs/family.md](docs/family.md).

## Desarrollo y licencia

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

Licencia [Apache License 2.0](LICENSE).
