# dsh-legal-clause

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) · [English](README-en.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25` · Local storage only, no network calls, no model calls
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **7,107** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-legal-clause); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

![dsh-legal-clause tool result card screenshot](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## Descripción general

`dsh-legal-clause` es un complemento local de análisis de árbol de cláusulas contractuales y cobertura de playbook para DeepSeek Harness. Divide contratos numerados en texto plano (`1.`, `1.2`, `1)`) en un árbol estructurado de cláusulas, asigna las cláusulas a un playbook integrado de 12 claves (o a playbooks versionados personalizados), informa cláusulas faltantes/no resueltas e incidencias de integridad de numeración, y almacena resultados en el dominio de almacenamiento local `legal_clause` con exportación JSON SHA-256.

## Inicio rápido

1. Instala el complemento:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. Configuración mínima (`cordis.patch.yml`, requiere los servicios del host `tools` y `storageDomain`):

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

3. Verifica con la muestra incluida:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

Desinstala con `dsh plugin --profile web remove dsh-legal-clause`.

## Capacidades principales

- **Análisis y persistencia de árbol de cláusulas**: `legal_clause_tree` divide líneas numeradas en una jerarquía, asigna nodos a 12 claves o `unresolved` y persiste registros en la tabla `contracts` del dominio `legal_clause` v1 (fallo cerrado con `E_CLAUSE_TREE_INVALID`).
- **Playbook integrado de 12 claves y personalizados**: Incluye 12 claves en Riesgo (`confidentiality`, `liability`, `indemnity`), Control (`termination`, `assignment`, `governing_law`, `dispute`), Comercial (`payment`, `price_adjustment`, `ip`) y Desempeño (`warranty`, `data_protection`), además de `legal_playbook_register` para playbooks versionados personalizados.
- **Integridad de numeración y cobertura sin estado**: `legal_clause_integrity` detecta duplicados, saltos, cláusulas fuera de orden y números >5000 (`E_CLAUSE_NUMBER_RANGE`); `legal_coverage_check` evalúa texto plano sin escribir en almacenamiento.
- **Exportación JSON verificable**: `legal_export_tree` escribe `exports/<contract_id>.json` con `sha256` y comprobaciones estrictas de nombre `[A-Za-z0-9._-]{1,120}`.

## Cómo funciona

![dsh-legal-clause workflow diagram](docs/assets/dsh-legal-clause-flow-v5-light.svg)

El texto plano UTF-8 del contrato se analiza en un árbol numerado de cláusulas, se comprueba contra el playbook activo y las reglas de integridad de numeración, se almacena opcionalmente en el dominio local `legal_clause` y se exporta a JSON bajo demanda.

![dsh-legal-clause quickstart terminal output](docs/assets/quickstart.png)

## Comandos, herramientas e interfaz

Es un complemento de herramientas exclusivamente en el host, sin comandos slash, rutas web ni ranuras de interfaz de cliente. Registra 7 herramientas:

| Herramienta | Nivel de riesgo | Descripción |
|---|---|---|
| `legal_playbook` | R0 solo lectura | Devuelve el playbook integrado de 12 claves |
| `legal_clause_tree` | R1 escritura local | Analiza cláusulas numeradas, asigna claves y almacena en `contracts` |
| `legal_playbook_register` | R1 escritura local | Registra un playbook versionado personalizado en `playbooks` |
| `legal_playbook_check` | R0 solo lectura | Evalúa `present`, `missing` y `coverage` para un contrato almacenado |
| `legal_export_tree` | R1 escritura local | Exporta un árbol de cláusulas a `exports/<contract_id>.json` con `sha256` |
| `legal_clause_integrity` | R0 solo lectura | Comprueba números de cláusula duplicados, faltantes, desordenados o fuera de rango |
| `legal_coverage_check` | R0 solo lectura | Ejecuta comprobación de cobertura de playbook sin estado sobre texto contractual plano |

Consulta [docs/configuration.md](docs/configuration.md) para ver los parámetros y códigos de error.

## Configuración

No se requieren claves de configuración de Schemastery. Usa `DSH_CLAUSE_HOME` (por defecto `$DSH_HOME/storages/dsh-legal-clause`) y `DSH_HOME` para controlar las rutas de almacenamiento y exportación. Consulta [docs/configuration.md](docs/configuration.md) para la referencia completa.

## Límites de seguridad, permisos y limitaciones conocidas

- **Solo local y cero red**: No realiza llamadas de red ni LLM; escribe únicamente dentro de `DSH_CLAUSE_HOME` y el dominio de almacenamiento `legal_clause` sin modificar los archivos originales.
- **Restricciones de entrada**: Acepta únicamente texto plano UTF-8 (recomendado ≤1 MB) y no analiza directamente binarios PDF ni DOCX.
- **Alcance de revisión**: Solo mapeo estructural y por palabras clave determinista; los resultados ayudan a la revisión legal y no constituyen asesoramiento jurídico.

## Compatibilidad

| Dimensión | Requisito |
|---|---|
| DeepSeek Harness | `>=0.4.0-alpha.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25` |
| Servicios del host | `tools`, `storageDomain` |
| Dependencias en ejecución | `fflate 0.8.4`, `zod 4.6.6` |

## Extensiones y uso avanzado

- **Playbooks de dominio personalizados**: Registra playbooks versionados para contratos de compras, SaaS o privacidad mediante `legal_playbook_register`, y vuelve a comprobar contratos almacenados con `legal_playbook_check`.
- **Pre-comprobaciones sin estado**: Ejecuta `legal_clause_integrity` y `legal_coverage_check` antes de persistir contratos para detectar errores de numeración de forma temprana.

## Preguntas frecuentes

**¿Se descartan las cláusulas que no coinciden con las 12 claves integradas?**  
No. Permanecen en el árbol analizado y se listan bajo `unresolved` para revisión manual.

**¿Por qué `legal_clause_integrity` lanza `E_CLAUSE_NUMBER_RANGE`?**  
Se rechazan números de cláusula superiores a 5000 para evitar que años (como `2026.`) o importes numéricos al principio de línea se interpreten erróneamente como identificadores de cláusula.

**¿Cómo aíslo el almacenamiento durante las pruebas?**  
Apunta `DSH_CLAUSE_HOME` o `DSH_HOME` a un directorio temporal antes de ejecutar pruebas.

## Ecosistema e interoperabilidad

- Usa el espacio de nombres de herramientas `legal_*` y un dominio de almacenamiento aislado `legal_clause` (v1). Funciona junto con [dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake), [dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite) y [dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance).
- Consulta [docs/family.md](docs/family.md) para ver el catálogo completo de 99 complementos de PerryLink DSH.

## Desarrollo y licencia

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

`pnpm run check` ejecuta `lint`, `typecheck`, `test` y `gate:sku10`. Licenciado bajo [Apache License 2.0](LICENSE) (consulta también `NOTICE` y `THIRD-PARTY-NOTICES`). Complemento comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
<!-- /automd:footer -->
