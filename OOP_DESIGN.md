# 개인 포트폴리오 객체지향 개선 설계 및 확인 문서

## 1. 어떤 기능을 왜 개선했는가? (개선 전후 비교)

- **변경 전(`37d8318` 커밋)**: `pages/index.js`(1,057줄) 한 파일 안에 모든 섹션의 텍스트·링크·태그와 화면 JSX가 하드코딩되어 있었습니다. 새 프로젝트를 추가하려면 긴 JSX 블록을 복사해 직접 수정해야 했고, 필수 정보 누락이나 중복 ID를 막을 수 없었으며, 방문자가 원하는 기술 스택의 프로젝트만 골라 보거나 긴 섹션을 접어 두는 기능도 없었습니다.
- **변경 후**: JavaScript로 페이지 동작과 콘텐츠 관리를 객체화하는 방식(구현 방식 1)을 선택해 다음 두 가지를 개선했습니다.
  1. **프로젝트 목록 관리 및 검색·태그 필터·정렬**: 프로젝트 데이터를 객체로 분리해 생성 시점에 규칙을 검증하고, 키워드 검색·카테고리 선택·다중 태그(AND) 필터·정렬·초기화 기능을 추가했습니다.
  2. **여러 섹션과 카드 상세의 펼침·접힘 관리**: 6개 섹션(`About` ~ `Contact`) 각각의 펼침 상태와 프로젝트 카드별 상세 보기 상태를 객체가 독립적으로 관리하도록 개선했습니다.
- **비교 방법**: 동일 저장소 내 기준선 커밋(`37d8318`) 대비 `git diff 37d8318` 또는 GitHub 커밋 비교(`compare/37d8318...main`)로 변경 전후 코드를 대조할 수 있습니다.

---

## 2. 주요 객체의 책임과 협력 구조

콘텐츠를 보관·검증하는 책임, 검색·정렬 조건을 판단하는 책임, 섹션 화면 상태를 관리하는 책임, 실제 화면을 그리는 책임을 다음과 같이 나누었습니다.

| 클래스 / 모듈 | 관리하는 상태(정보) | 수행하는 동작(책임) |
| --- | --- | --- |
| `Project` (`lib/portfolio/Project.mjs`) | 프로젝트 ID, 제목, 요약, 카테고리, 태그, 주요 성과(`highlights`), 링크, 수상 여부, 표시 순서 | 생성 시 필수 값·링크 형식 검증 및 태그 중복 정리, `hasTag()`, `matchesKeyword()`, 정렬용 `priorityScore` 계산 |
| `ProjectFilter` (`lib/portfolio/ProjectFilter.mjs`) | 검색어(`#keyword`), 선택 태그(`#selectedTags`), 카테고리(`#category`), 정렬 기준(`#sortBy`) | 조건 변경 시 유효성 검사, `matches(project)`로 조건 일치 판별, `sort(projects)`로 정렬, `reset()`으로 조건 초기화 |
| `ProjectCatalog` (`lib/portfolio/ProjectCatalog.mjs`) | 등록된 `Project` 원본 목록(`#projects`) | `add()` 시 중복 ID 차단, 전체 태그·카테고리 집계, `query(filter)`로 원본을 훼손하지 않고 필터링·정렬 결과 반환 |
| `SectionState` / `SectionManager` (`lib/portfolio/SectionManager.mjs`) | 각 섹션의 메타정보(`key`, `step`, `title`), 펼침 여부(`#expanded`), 열린 상세 카드 ID 집합(`#openDetailIds`) | 섹션별 `toggleSection()`, 카드별 `toggleDetail()` 처리, 미등록 섹션 요청 거부 및 섹션 간 상태 격리 |
| React 컴포넌트 (`pages/index.js`, `components/portfolio/*`) | 도메인 객체 참조 및 에러 메시지 표시 상태 | 사용자 클릭·입력을 객체 메서드에 전달하고 반환된 결과만 화면으로 렌더링 |

```mermaid
flowchart LR
  UI["pages/index.js & UI 컴포넌트"] -->|"조건 변경 / 초기화"| Filter["ProjectFilter"]
  UI -->|"query(filter)"| Catalog["ProjectCatalog"]
  Catalog -->|"matches(project) / sort()"| Filter
  Filter -->|"matchesKeyword() / hasTag()"| Project["Project"]
  UI -->|"toggleSection() / toggleDetail()"| SecMgr["SectionManager"]
  SecMgr -->|"toggle()"| SecState["SectionState (각 섹션)"]
```

**주요 기능 실행 흐름 예시 (태그 클릭 시)**:
1. 사용자가 프로젝트 툴바에서 `'Python'` 태그 버튼을 누르면 `pages/index.js`가 `filter.toggleTag('Python')`을 호출합니다.
2. `ProjectFilter`는 빈 문자열 여부를 검사한 뒤 `#selectedTags` 상태를 갱신합니다.
3. 이어서 `catalog.query(filter)`가 호출되면 `ProjectCatalog`는 보관 중인 각 `Project`를 `filter.matches(project)`에 전달하고, `ProjectFilter`는 `project.hasTag('Python')`과 키워드·카테고리 조건을 확인합니다.
4. 조건을 통과한 항목들은 `filter.sort()`를 거쳐 새 배열로 반환되고, `ProjectCard`가 이를 받아 화면을 갱신합니다.

---

## 3. 적용한 객체지향 개념과 주요 설계 결정

### 적용한 객체지향 개념
- **캡슐화와 정보 은닉**: 모든 클래스의 내부 상태를 JavaScript private 필드(`#id`, `#projects`, `#selectedTags`, `#expanded` 등)로 숨기고, `tags`·`highlights`·`links`·`getAll()` 조회 시 배열 복사본을 반환해 외부에서 원본 데이터를 임의로 바꾸지 못하게 막았습니다.
- **단일 책임과 객체 합성**: `SectionManager`가 여러 `SectionState` 인스턴스를 `Map`으로 합성해 관리하고, `ProjectCatalog`가 `Project`와 `ProjectFilter`를 조합해 조회를 수행하도록 역할을 분리했습니다.

### 설계 결정 1: 억지 상속 대신 역할 중심의 클래스 구성과 합성 선택
- **이유**: 포트폴리오에는 프로젝트 외에도 기술 스택 아이콘, 타임라인 문구, 연락처 링크가 있지만 이들은 별도의 상태 변화나 규칙 검증 동작이 없는 정적 표시 데이터입니다. 이 항목들까지 공통 부모 클래스로 묶어 상속 계층을 만들면 화면에 쓰이지 않는 필드까지 억지로 채워야 해서 구조만 복잡해집니다. 따라서 상태와 규칙·동작이 실제로 필요한 **프로젝트 탐색(`Project`, `ProjectFilter`, `ProjectCatalog`)**과 **섹션 상태(`SectionState`, `SectionManager`)**에만 클래스를 도입하고 객체 간 협력(합성)으로 문제를 해결했습니다.

### 설계 결정 2: 잘못된 상태 변경 거부 및 원본 상태 보존 규칙
- **이유**: 객체가 스스로 규칙을 지키도록 생성자와 상태 변경 메서드에서 검증을 수행합니다.
  - `Project`: 제목·요약 등 필수 문자열이 비어 있거나 `highlights`가 0개이거나 `http/https`가 아닌 링크(`javascript:` 등)가 들어오면 생성을 거부합니다. 대소문자가 다른 중복 태그(`['Python', 'python']`)는 하나로 정규화합니다.
  - `ProjectCatalog`: 이미 존재하는 프로젝트 `id`가 다시 등록되면 예외를 던지고 기존 목록을 그대로 유지합니다.
  - `ProjectFilter` & `SectionManager`: 허용되지 않은 정렬 기준이나 공백 태그 요청이 들어오면 거부하여 직전의 유효한 필터 조건을 유지합니다. 또한 `filter.reset()`으로 필터를 해제해도 `SectionManager`가 관리하는 각 섹션의 접힘/펼침 상태는 영향을 받지 않습니다.

---

## 4. 동작 확인 사례 및 결과

Node.js 내장 테스트 러너(`npm test`, `tests/*.test.mjs` 총 7개 테스트 케이스)와 정적 빌드(`npm run build`) 및 브라우저 화면 조작으로 아래 사례를 확인했습니다.

| 구분 | 입력 · 요청 조건 | 예상 결과 | 실제 확인 결과 |
| --- | --- | --- | --- |
| **정상 동작** | 기본 목록 조회 후 검색어 `'Wav2Vec2'`, 다중 태그 `'Python'`+`'FastAPI'`, 카테고리 `'Systems Programming'`, 정렬 `'title-asc'` 차례로 적용 | 기본 4건 표시 → 검색 시 `lope` 1건 → 다중 태그 시 `moana` 1건 → 카테고리 시 `pintos` 1건 → 제목 오름차순 `[lope, mischief, moana, pintos]` 정렬 | 의도대로 필터링·정렬되며 툴바의 `표시 중: N / 4` 카운트 일치 확인 (`project-catalog-filter.test.mjs` 통과) |
| **경계 · 예외** | ① 공백 제목, 빈 `highlights`, `javascript:alert(1)` 링크로 `Project` 생성 시도<br>② 기존 `'lope'`와 중복된 ID 추가 시도<br>③ 매칭되지 않는 검색어 입력 | ①·② 모두 `Error` 발생으로 등록 거부 및 기존 4건 목록 유지<br>③ 예외 없이 `matchedCount: 0` 반환 및 화면에 빈 결과 안내와 `필터 초기화` 버튼 표시 | 모든 예외 차단 및 빈 검색 결과 안내 UI 정상 표시 확인 |
| **상태 유지** | ① 키워드 `'Moana'`·정렬 `'title-desc'` 설정 후 잘못된 정렬값(`'invalid-mode'`) 요청<br>② `'activities'` 섹션을 접은 뒤 `filter.reset()` 실행 및 `'projects'` 섹션 접기 | ① 예외 발생 후 기존 `'Moana'`·`'title-desc'` 조건 그대로 유지<br>② 필터 초기화 시 프로젝트 4건 복원, `'activities'` 접힘 상태 유지 및 나머지 섹션 펼침 상태 유지 | 기존 유효 필터 조건 유지, 섹션 간 펼침 상태 독립 유지, 방어적 복사 동작 모두 확인 (`section-manager.test.mjs` 통과) |
| **확장 · 변경** | 새 `Project`(`'lingua-award'`, 태그 `'TypeScript'`)를 `catalog.add()`로 추가하고, 새 섹션 `'awards'`를 `sectionManager.registerSection()`으로 등록 | 기존 클래스나 UI 로직 수정 없이 전체 태그 목록에 `'TypeScript'`가 자동 집계되어 필터링되고, `'awards'` 섹션도 독립적으로 접기/펼치기 동작 | 신규 프로젝트 검색 및 신규 섹션 토글 정상 동작, 기존 콘텐츠(스킬 21개·활동 3개·여정 4단계·연락처 3개) 보존 확인 |

---

## 5. 대안 방식과의 비교 (이점 · 비용 · 한계)

- **이점**: Python이나 Java로 로컬에서 정적 HTML을 찍어내는 방식(구현 방식 2)과 비교하면, 기존 Next.js + Three.js 기반 포트폴리오 디자인을 그대로 살리면서도 브라우저 안에서 **실시간 검색, 태그 조합 필터링, 즉시 정렬, 섹션 접기/펼치기** 같은 사용자 상호작용을 페이지 새로고침 없이 제공할 수 있습니다. 또한 새 프로젝트를 추가할 때 JSX를 고칠 필요 없이 `portfolioData.mjs`에 `new Project({...})` 항목 하나만 추가하면 검증·태그 버튼 생성·검색 대상 등록이 한 번에 처리됩니다.
- **비용**: 단순 하드코딩 JSX와 비교하면 도메인 클래스 파일(`lib/portfolio/*.mjs`)과 상태 연결 코드를 나누어 관리해야 하는 초기 설계 비용이 발생합니다.
- **한계**: 별도 백엔드 서버나 데이터베이스 없이 브라우저 메모리에서 동작하는 정적 사이트(`output: 'export'`) 구조이므로, 방문자가 화면에서 필터나 접기 상태를 조작한 내용은 새로고침 시 기본 상태로 돌아가며 웹 화면에서 새 프로젝트를 영구 저장하는 관리자 기능은 포함하지 않습니다.

---

## 6. 참고 자료 및 출처

- 기본 레이아웃 영감: [Takuya Matsuyama Website](https://www.craftz.dog/) (1차 과제 포트폴리오 베이스 레이아웃)
- 사용 라이브러리: [Next.js](https://nextjs.org/) (Static Export), [React](https://react.dev/), [Chakra UI](https://chakra-ui.com/), [Framer Motion](https://www.framer.com/motion/), [Three.js](https://threejs.org/) (`VoxelBunny`), WebGL2 배경(`DarkVeil`)
