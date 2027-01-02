# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) · Node `^24.22.3 || >=26.13.1` · 로컬 저장 전용·외부 통신 없음

![dsh-legal-clause 도구 결과 카드](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## 개요

`dsh-legal-clause`는 DeepSeek Harness용 로컬 계약 조항 트리 파싱 및 Playbook 커버리지 점검 플러그인입니다. UTF-8 일반 텍스트 계약을 번호 계층 트리로 분해해 내장 12키 Playbook 또는 사용자 정의 Playbook에 매핑하고 누락·미분류(`unresolved`)·번호 오류를 보고하며, SHA-256 JSON 내보내기와 기술이전 계약 28규칙 엔진을 제공합니다.

## 빠른 시작

1. 플러그인을 설치합니다:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. 내장 샘플로 검증합니다:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **형식 안내**: UTF-8 일반 텍스트 계약만 입력받습니다(PDF는 텍스트 변환 후 입력). 제거: `dsh plugin --profile web remove dsh-legal-clause`.

## 핵심 기능

- **조항 트리 파싱 및 저장**: `legal_clause_tree`가 번호 조항을 파싱해 `legal_clause` 도메인 `contracts` 테이블에 저장합니다(`E_CLAUSE_TREE_INVALID`).
- **내장 12키 및 사용자 Playbook**: 위험·통제·상무·이행 12개 핵심 조항과 `legal_playbook_register` 버전 관리를 지원합니다.
- **번호 무결성 및 무상태 점검**: `legal_clause_integrity`가 중복·누락·순서 오류·5000 초과(`E_CLAUSE_NUMBER_RANGE`)를 검출하고, `legal_coverage_check`가 저장 없이 커버리지를 점검합니다.
- **검증 가능 JSON 내보내기 및 기술이전 엔진**: `legal_export_tree`가 `sha256` 포함 JSON을 내보내며 `reviewTechTransferContract`가 4유형 28규칙을 제공합니다.

## 작동 방식

![dsh-legal-clause 워크플로 다이어그램](docs/assets/dsh-legal-clause-flow-v5-light.svg)

UTF-8 계약 텍스트를 조항 트리로 분해한 뒤 Playbook 매핑과 번호 무결성 검사를 수행하고 로컬 `legal_clause` 도메인 저장 및 JSON 내보내기를 지원합니다.

![dsh-legal-clause 빠른 시작 출력](docs/assets/quickstart.png)

## 명령, 도구 및 UI

7개의 로컬 도구를 등록합니다:

| 도구 | 위험도 | 설명 |
|---|---|---|
| `legal_playbook` | R0 읽기 전용 | 내장 12키 Playbook 조회 |
| `legal_clause_tree` | R1 로컬 쓰기 | 번호 조항 트리 파싱 및 `contracts` 저장 |
| `legal_playbook_register` | R1 로컬 쓰기 | 사용자 정의 버전화 Playbook 등록 |
| `legal_playbook_check` | R0 읽기 전용 | 저장된 계약의 `present` / `missing` / `coverage` 점검 |
| `legal_export_tree` | R1 로컬 쓰기 | `exports/<contract_id>.json` 내보내기 및 `sha256` 반환 |
| `legal_clause_integrity` | R0 읽기 전용 | 중복·누락·순서 오류·범위 초과 점검 |
| `legal_coverage_check` | R0 읽기 전용 | 일반 텍스트 무상태 커버리지 점검 |

전체 매개변수는 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 구성

별도 Schemastery 키는 없으며 환경 변수 `DSH_CLAUSE_HOME`과 `DSH_HOME`으로 저장 경로를 제어합니다. 자세한 내용은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 경계, 권한 및 알려진 제한 사항

- **완전 로컬·제로 네트워크**: 네트워크·모델 호출 없이 `DSH_CLAUSE_HOME`과 `legal_clause` 도메인에만 기록합니다.
- **입력 및 범위**: UTF-8 일반 텍스트 전용(권장 ≤1 MB)이며 법률 자문을 대체하지 않습니다.

## 호환성

| 항목 | 요구 사항 |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC 기본 모드 지원) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| 호스트 서비스 | `tools`, `storageDomain` |
| 런타임 의존성 | `fflate 0.8.4`, `zod 4.6.6` |

## 확장 및 고급 사용

- **맞춤 Playbook 등록**: `legal_playbook_register`로 도메인별 기준을 관리하고 기존 계약을 재평가하세요.
- **무상태 사전 점검**: 저장 전 `legal_clause_integrity`와 `legal_coverage_check`로 형식을 확인하세요.

## FAQ

**12키에 매칭되지 않는 조항은 사라지나요?**
아니요. 모두 `unresolved` 항목으로 트리에 보존됩니다.

**`E_CLAUSE_NUMBER_RANGE`는 왜 발생하나요?**
줄 시작의 연도(`2026.`) 오인식을 막기 위해 5000을 초과하는 조항 번호를 차단합니다.

## 생태계 및 상호운용성

`legal_*` 네임스페이스와 독립 `legal_clause` 도메인을 사용하며 `dsh-legal-intake`, `dsh-contract-suite`, `dsh-contract-stance`와 함께 동작합니다. 전체 목록은 [docs/family.md](docs/family.md)에서 확인하세요.

## 개발 및 라이선스

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

[Apache License 2.0](LICENSE)으로 배포됩니다.
