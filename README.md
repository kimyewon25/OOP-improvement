# Yewon Kim — Portfolio (OOP Refactoring)

한국외국어대학교 ELLT(English Linguistics & Language Technology)학과 및 컴퓨터공학부 이중전공 개인 포트폴리오를 객체지향 프로그래밍(OOP)으로 개선한 과제 저장소입니다.

- **2차 과제 저장소 (Public)**: [https://github.com/kimyewon25/OOP-improvement](https://github.com/kimyewon25/OOP-improvement)
- **개선 페이지 실행 URL (GitHub Pages)**: [https://kimyewon25.github.io/OOP-improvement/](https://kimyewon25.github.io/OOP-improvement/)
- **1차 기존 포트폴리오 사이트**: [https://kimyewon25.github.io/](https://kimyewon25.github.io/)

## 핵심 코드 및 문서 구성

- **OOP 설계 및 검증 문서**: [OOP_DESIGN.md](./OOP_DESIGN.md)
- **도메인 객체 (`lib/portfolio/`)**
  - `Project.mjs`: 개별 프로젝트 정보·검증 규칙 및 키워드/태그 일치 판별
  - `ProjectFilter.mjs`: 검색어·카테고리·태그·정렬 조건 관리 및 유효성 유지
  - `ProjectCatalog.mjs`: 프로젝트 원본 목록 보관, 중복 ID 방지, 조건별 조회
  - `SectionManager.mjs`: `SectionState`·`SectionManager`를 통한 섹션별 펼침/접힘 및 카드 상세 상태 격리
  - `portfolioData.mjs`: 포트폴리오 콘텐츠 및 기본 카탈로그·섹션 초기화
- **화면 표시 컴포넌트 (`components/portfolio/`, `pages/index.js`)**: 객체 상태와 조회 결과를 받아 렌더링 및 사용자 입력 전달
- **단위 테스트 (`tests/`)**: `project-catalog-filter.test.mjs`, `section-manager.test.mjs`

## 실행 및 확인 방법

```bash
# 의존성 설치
npm install

# 로컬 개발 서버 실행 (http://localhost:3000)
npm run dev

# 단위 테스트 실행 (Node.js 내장 테스트 러너)
npm test

# GitHub Pages용 정적 빌드 (out/ 생성)
npm run build
```

## 변경 전후 비교

- 기존 1차 포트폴리오 기준선 커밋: `37d8318`
- 로컬 비교 명령어: `git diff 37d8318`
- GitHub 비교 링크: `https://github.com/kimyewon25/OOP-improvement/compare/37d8318...main`

---

Layout inspired by [Takuya Matsuyama](https://www.craftz.dog/).
