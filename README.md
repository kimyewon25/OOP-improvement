# Yewon Kim - Portfolio (OOP Refactoring)

김예원-개인 포트폴리오를 객체지향 프로그래밍(OOP)으로 개선하는 과제

- **2차 과제 저장소 (Public)**: [https://github.com/kimyewon25/OOP-improvement](https://github.com/kimyewon25/OOP-improvement)
- **2차 개선 페이지 실행 URL (GitHub Pages)**: [https://kimyewon25.github.io/OOP-improvement/](https://kimyewon25.github.io/OOP-improvement/)
- **1차 기존 포트폴리오 사이트**: [https://kimyewon25.github.io/](https://kimyewon25.github.io/)
- **1차 기존 포트폴리오 원본 저장소 (변경 전 비교용)**: [https://github.com/kimyewon25/kimyewon25.github.io](https://github.com/kimyewon25/kimyewon25.github.io)

## 주요 파일 구성

- **설계 및 확인 문서**: [OOP_DESIGN.md](./OOP_DESIGN.md)
- **객체 구현 파일**
  - `Project.mjs`: 개별 프로젝트 데이터 보관, 입력값 검증, 키워드 및 태그 일치 확인
  - `ProjectFilter.mjs`: 검색어, 카테고리, 태그, 정렬 조건 관리
  - `ProjectCatalog.mjs`: 전체 프로젝트 목록 관리, 중복 ID 방지, 조건별 조회
  - `SectionManager.mjs`: 섹션별 접기/펼치기 및 카드 상세 보기 상태 관리
  - `portfolioData.mjs`: 포트폴리오 초기 데이터 및 객체 생성
- **화면 파일**: `index.js`, `ProjectCard.js`, `ProjectExplorerToolbar.js`, `SectionContainer.js` 등
- **테스트 파일**: `project-catalog-filter.test.mjs`, `section-manager.test.mjs`

## 실행 및 확인 방법

```bash
# 패키지 설치
npm install

# 개발 서버 실행 (http://localhost:3000)
npm run dev

# 동작 확인 테스트 실행
npm test

# GitHub Pages 정적 빌드
npm run build
```

---

Layout inspired by [Takuya Matsuyama](https://www.craftz.dog/).
