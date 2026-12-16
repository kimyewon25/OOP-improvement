# 개인 포트폴리오 객체지향 개선 설계 문서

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

**주요 기능 실행 흐름 예시 (태그 클릭 시)**:
1. 사용자가 프로젝트 툴바에서 `'Python'` 태그 버튼을 누르면 `pages/index.js`가 `filter.toggleTag('Python')`을 호출합니다.
2. `ProjectFilter`는 빈 문자열 여부를 검사한 뒤 `#selectedTags` 상태를 갱신합니다.
3. 이어서 `catalog.query(filter)`가 호출되면 `ProjectCatalog`는 보관 중인 각 `Project`를 `filter.matches(project)`에 전달하고, `ProjectFilter`는 `project.hasTag('Python')`과 키워드·카테고리 조건을 확인합니다.
4. 조건을 통과한 항목들은 `filter.sort()`를 거쳐 새 배열로 반환되고, `ProjectCard`가 이를 받아 화면을 갱신합니다.

---

## 3. 적용한 객체지향 개념

### 3.1 추상화 (Abstraction)
- **개념**: 복잡한 화면 요소나 문제 영역에서 불필요한 세부 구현은 감추고, 목적에 꼭 필요한 핵심 속성(상태)과 행위(메서드)만 추려 모델로 정의하는 개념입니다. 추상화가 잘 되어 있으면 객체를 사용하는 쪽은 내부 동작 방식을 일일이 알지 못해도 의미가 명확한 인터페이스만으로 기능을 수행할 수 있습니다.
- **적용 사례**:
  - **포트폴리오 프로젝트의 도메인 모델화 (`Project`)**: 변경 전 `pages/index.js`에서는 각 프로젝트가 배지 색상, 여백, 버튼 태그 등 수십 줄의 JSX 마크업 조각으로만 존재했습니다. 이를 `Project` 클래스(`lib/portfolio/Project.mjs`)로 추상화하여 프로젝트가 지녀야 할 핵심 속성(`id`, `title`, `category`, `tags`, `highlights`, `links`, `awarded`, `order`)과 도메인 질의 동작(`hasTag()`, `matchesKeyword()`, `priorityScore`)으로 명확히 정의했습니다.
  - **고수준 조작 인터페이스 제공 (`ProjectCatalog`, `ProjectFilter`, `SectionManager`)**: 화면 컴포넌트(`pages/index.js`)는 대소문자 정규화나 다중 배열 탐색 과정을 직접 구현하지 않고, `filter.toggleTag('Python')`, `catalog.query(filter)`, `sectionManager.toggleSection('projects')`처럼 의도가 드러나는 메서드만 호출해 화면을 제어합니다.

### 3.2 캡슐화와 정보 은닉 (Encapsulation & Information Hiding)
- **개념**: 연관된 데이터(상태)와 그 데이터를 다루는 메서드를 하나의 객체 안에 묶고(캡슐화), 내부 필드와 세부 구현을 외부에 숨겨(정보 은닉) 공개된 메서드를 통해서만 상태를 읽거나 변경하도록 제한하는 개념입니다. 외부의 임의 조작으로 데이터가 깨지는 것을 막고, 객체 스스로 유효한 상태(불변식)를 유지할 수 있게 합니다.
- **적용 사례**:
  - **Private 필드(`#`)를 통한 직접 접근 차단**: `Project`의 `#id`·`#tags`·`#highlights`, `ProjectFilter`의 `#keyword`·`#selectedTags`·`#sortBy`, `ProjectCatalog`의 `#projects`, `SectionState`의 `#expanded`·`#openDetailIds`, `SectionManager`의 `#sections`를 모두 JavaScript private 필드로 선언해 외부에서 `catalog.#projects.push(...)`나 `filter.#sortBy = 'invalid'`처럼 상태를 직접 변조할 수 없도록 막았습니다.
  - **방어적 복사(Defensive Copy)로 내부 참조 보호**: 내부 배열이나 객체를 그대로 반환하면 외부에서 반환값을 수정해 객체 내부 상태까지 바꿀 수 있습니다. 이를 방지하기 위해 `Project`의 `tags`·`highlights`·`links` getter와 `ProjectFilter.selectedTags`, `ProjectCatalog.getAll()`은 항상 새 복사본을 반환합니다.
    ```js
    // lib/portfolio/Project.mjs — 원본 배열·객체 참조 대신 복사본 반환
    get highlights() {
      return [...this.#highlights]
    }

    get links() {
      return this.#links.map(link => ({ ...link }))
    }
    ```
  - **생성자·메서드 내부 검증을 통한 무결성 유지**: `Project` 생성자는 필수 문자열 공백 여부, `highlights` 최소 1개 조건, `http/https` URL 형식(`validateHttpUrl`), 대소문자 중복 태그 정규화(`normalizeTextList`)를 스스로 검증합니다. 또한 `ProjectCatalog.add()`는 중복 프로젝트 ID 등록을 차단하고, `ProjectFilter.setSortBy()`는 허용된 정렬 모드(`SORT_MODES`)가 아닌 입력을 거부하여 항상 유효한 상태만 유지합니다.

### 3.3 단일 책임 원칙 (Single Responsibility Principle)
- **개념**: 하나의 클래스는 하나의 명확한 책임만 가져야 하며, 클래스를 수정해야 할 이유 역시 하나뿐이어야 한다는 설계 원칙입니다. 서로 다른 책임이 한곳에 뒤섞여 있으면 한 기능을 수정할 때 다른 기능이 연쇄적으로 영향을 받아 유지보수가 어려워집니다.
- **적용 사례**:
  - **단일 거대 페이지의 역할 분리**: 기존 1,057줄짜리 `pages/index.js`에 혼재되어 있던 역할을 변경 이유에 따라 5개 도메인 클래스와 UI 계층으로 분리했습니다.
    - 개별 프로젝트의 속성 검증 및 키워드·태그 보유 판별 규칙이 바뀔 때 → `Project`
    - 검색·카테고리·다중 태그(AND)·정렬 기준이 바뀔 때 → `ProjectFilter`
    - 전체 프로젝트 목록 보관, 중복 방지, 태그·카테고리 집계가 바뀔 때 → `ProjectCatalog`
    - 각 섹션의 펼침 여부와 카드별 상세 보기 상태 관리가 바뀔 때 → `SectionState`, `SectionManager`
    - 화면 배치와 스타일 표현이 바뀔 때 → React 컴포넌트(`pages/index.js`, `components/portfolio/*`)
  - **변경 영향의 국소화**: 예를 들어 주요 프로젝트 우선 정렬(`highlight-first`)의 가중치 계산식(수상 여부 +100점, 외부 링크 보유 +10점)을 변경하더라도 `Project.priorityScore`와 `ProjectFilter.sort()`만 수정하면 되며, `ProjectCatalog`나 `SectionManager`, `ProjectCard`의 UI 코드는 건드릴 필요가 없습니다.

### 3.4 객체 합성과 위임 (Composition & Delegation)
- **개념**: 한 객체가 다른 객체들을 내부 속성으로 포함해 구성하고(`has-a`, 합성), 세부 처리는 그 데이터를 직접 소유한 객체의 메서드에 맡기는(위임) 방식입니다. 객체의 내부 데이터를 외부로 꺼내 절차적으로 처리하는 대신 객체에게 메시지를 보내 일을 시킴으로써(**Tell, Don't Ask**) 결합도를 낮추고 협력 구조를 명확하게 만듭니다.
- **적용 사례**:
  - **`SectionManager`와 `SectionState`의 합성을 통한 상태 격리**: `SectionManager`는 `Map`(`#sections`)으로 6개 섹션 각각의 `SectionState` 인스턴스를 합성해 보유합니다. `sectionManager.toggleSection('activities')`나 `sectionManager.toggleDetail('projects', 'moana')`가 호출되면 `SectionManager`는 등록된 섹션 키인지만 확인한 뒤, 실제 펼침 상태 반전과 열린 상세 카드 집합(`#openDetailIds`) 갱신은 해당 `SectionState`의 `toggle()`과 `toggleDetail()`에 위임합니다. 덕분에 특정 섹션을 접거나 필터를 초기화해도 다른 섹션의 상태는 독립적으로 유지됩니다.
  - **`ProjectCatalog` → `ProjectFilter` → `Project`로 이어지는 연쇄 위임**: 목록 조회 시 카탈로그가 프로젝트 필드를 직접 꺼내 비교하지 않고 `ProjectFilter`에 판별·정렬을 위임하며, `ProjectFilter`는 다시 개별 항목의 일치 여부를 `Project` 자신에게 위임합니다.
    ```js
    // lib/portfolio/ProjectCatalog.mjs — 조건 판별과 정렬을 ProjectFilter에 위임
    const matched = baseList.filter(project => filter.matches(project))
    const sorted = filter.sort(matched)

    // lib/portfolio/ProjectFilter.mjs — 키워드·태그 일치 판별을 Project에 위임
    matches(project) {
      if (!project.matchesKeyword(this.#keyword)) {
        return false
      }
      if (
        this.#selectedTags.length > 0 &&
        !this.#selectedTags.every(tag => project.hasTag(tag))
      ) {
        return false
      }
      ...
    }
    ```

### 3.5 개방-폐쇄 원칙 (Open-Closed Principle)과 메시지 기반 협력
- **개념**: 소프트웨어 구성 요소는 **확장에는 열려 있고(Open for extension), 기존 코드의 수정에는 닫혀 있어야(Closed for modification)** 한다는 원칙입니다. 객체들이 내부 구현이 아닌 공개 메서드 계약(메시지)에만 의존해 협력하면, 새로운 항목이나 조건이 추가될 때 기존 클래스를 고치지 않고도 기능을 확장할 수 있습니다.
- **적용 사례**:
  - **새 프로젝트·태그·카테고리의 무수정 확장**: 포트폴리오에 새 프로젝트를 추가할 때 `ProjectCatalog`, `ProjectFilter`, UI 컴포넌트를 수정할 필요 없이 `portfolioData.mjs`에 `new Project({...})` 인스턴스만 추가하면 됩니다. `ProjectCatalog.getAllTags()`와 `getAllCategories()`가 등록된 `Project` 객체들의 공개 인터페이스를 통해 새 태그와 카테고리를 자동 집계하고 화면의 필터 툴바에 즉시 반영합니다.
  - **공통 `SectionState` 계약을 통한 섹션 확장**: `About`부터 `Contact`까지 성격이 다른 6개 섹션이 모두 `SectionState`의 동일한 메서드 계약(`expanded`, `toggle()`, `toggleDetail()`, `isDetailOpen()`)으로 동작하므로, `PORTFOLIO_SECTIONS`에 새 섹션(예: 수상 내역)을 추가 등록하기만 하면 기존 관리 로직이나 `SectionContainer` 컴포넌트 수정 없이 동일한 접기/펼치기 기능을 그대로 사용할 수 있습니다.
  - **질의 객체(`ProjectFilter`) 분리를 통한 조회 조건 확장**: `ProjectCatalog.query(filter)`는 개별 검색 조건을 매개변수로 나열해 받는 대신 `ProjectFilter` 객체를 전달받아 `isDefault()`, `matches(project)`, `sort(projects)` 메시지로만 협력하므로, 향후 필터 조건이나 정렬 방식이 추가되더라도 `ProjectCatalog` 코드는 변경되지 않습니다.

