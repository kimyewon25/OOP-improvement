import test from 'node:test'
import assert from 'node:assert/strict'
import {
  Project,
  ProjectCatalog,
  ProjectFilter,
  createDefaultProjectCatalog
} from '../lib/portfolio/index.mjs'

function createSampleProject(overrides = {}) {
  return new Project({
    id: 'sample',
    title: 'Sample Project',
    subtitle: 'Sample Subtitle',
    summary: 'Sample summary',
    category: 'Web App',
    categoryBadge: '05 · Web App',
    highlights: ['핵심 기능 구현'],
    links: [{ label: 'Demo', href: 'https://example.com' }],
    tags: ['JavaScript', 'OOP'],
    order: 5,
    ...overrides
  })
}

test('정상 동작: 키워드 검색, 다중 태그(AND) 필터, 카테고리 필터 및 정렬이 의도대로 동작한다', () => {
  const catalog = createDefaultProjectCatalog()
  const filter = new ProjectFilter()

  const initialResult = catalog.query(filter)
  assert.equal(initialResult.totalCount, 4)
  assert.equal(initialResult.matchedCount, 4)
  assert.deepEqual(
    initialResult.items.map(item => item.id),
    ['lope', 'moana', 'pintos', 'mischief']
  )

  filter.setKeyword('Wav2Vec2')
  assert.deepEqual(
    catalog.query(filter).items.map(item => item.id),
    ['lope']
  )

  filter.reset()
  filter.toggleTag('Python')
  filter.toggleTag('FastAPI')
  assert.deepEqual(
    catalog.query(filter).items.map(item => item.id),
    ['moana']
  )

  filter.reset()
  filter.setCategory('Systems Programming')
  assert.deepEqual(
    catalog.query(filter).items.map(item => item.id),
    ['pintos']
  )

  filter.reset()
  filter.setSortBy('title-asc')
  assert.deepEqual(
    catalog.query(filter).items.map(item => item.id),
    ['lope', 'mischief', 'moana', 'pintos']
  )
})

test('경계·예외 상황: 필수 값 누락, 잘못된 URL, 중복 ID 등록, 검색 결과 없음 및 잘못된 정렬 요청을 처리한다', () => {
  assert.throws(() => createSampleProject({ title: '   ' }))
  assert.throws(() => createSampleProject({ highlights: [] }))
  assert.throws(() =>
    createSampleProject({
      links: [{ label: 'Bad', href: 'javascript:alert(1)' }]
    })
  )

  const catalog = createDefaultProjectCatalog()
  assert.throws(() => catalog.add(createSampleProject({ id: 'lope' })))
  assert.equal(catalog.getAll().length, 4)

  const filter = new ProjectFilter()
  filter.setKeyword('존재하지않는키워드')
  const emptyResult = catalog.query(filter)
  assert.equal(emptyResult.matchedCount, 0)
  assert.deepEqual(emptyResult.items, [])
})

test('상태 유지: 잘못된 필터 변경 요청을 거부하면 직전 유효 조건이 유지되고 reset 시 원본 목록이 복원된다', () => {
  const catalog = createDefaultProjectCatalog()
  const filter = new ProjectFilter()

  filter.setKeyword('Moana')
  filter.setSortBy('title-desc')

  assert.throws(() => filter.setSortBy('invalid-mode'))
  assert.throws(() => filter.toggleTag('   '))
  assert.equal(filter.keyword, 'Moana')
  assert.equal(filter.sortBy, 'title-desc')

  filter.reset()
  assert.equal(filter.isDefault(), true)
  assert.deepEqual(
    catalog.query(filter).items.map(item => item.id),
    ['lope', 'moana', 'pintos', 'mischief']
  )

  const lope = catalog.getById('lope')
  const copiedTags = lope.tags
  copiedTags.push('MutatedTag')
  assert.equal(lope.hasTag('MutatedTag'), false)
})

test('확장 확인: 새 프로젝트를 카탈로그에 추가하면 기존 코드 수정 없이 태그 집계와 검색에 반영된다', () => {
  const catalog = createDefaultProjectCatalog()
  const newProject = createSampleProject({
    id: 'lingua-award',
    title: 'Lingua Toolkit',
    tags: ['TypeScript', 'NLP'],
    order: 4
  })

  catalog.add(newProject)
  assert.equal(catalog.getAll().length, 5)
  assert.ok(catalog.getAllTags().includes('TypeScript'))

  const filter = new ProjectFilter({ selectedTags: ['TypeScript'] })
  const result = catalog.query(filter)
  assert.equal(result.matchedCount, 1)
  assert.equal(result.items[0].id, 'lingua-award')
})
