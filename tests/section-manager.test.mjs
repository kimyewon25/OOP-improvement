import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ACTIVITIES,
  CONTACTS,
  JOURNEY_STEPS,
  ProjectFilter,
  SKILLS,
  createDefaultProjectCatalog,
  createDefaultSectionManager
} from '../lib/portfolio/index.mjs'

test('섹션 상태 격리: 한 섹션이나 카드 상세를 접고 펼쳐도 다른 섹션의 상태는 영향을 받지 않는다', () => {
  const manager = createDefaultSectionManager()

  assert.equal(manager.getSections().length, 6)
  assert.equal(manager.isExpanded('projects'), true)
  assert.equal(manager.isExpanded('skills'), true)

  manager.toggleSection('projects')
  manager.toggleDetail('projects', 'lope')

  assert.equal(manager.isExpanded('projects'), false)
  assert.equal(manager.isDetailOpen('projects', 'lope'), true)
  assert.equal(manager.isDetailOpen('projects', 'moana'), false)

  for (const otherKey of ['about', 'skills', 'activities', 'journey', 'contact']) {
    assert.equal(manager.isExpanded(otherKey), true)
  }
})

test('예외 및 독립성: 미등록 섹션 요청을 거부하고 필터 초기화 후에도 섹션 접힘 상태는 유지된다', () => {
  const catalog = createDefaultProjectCatalog()
  const filter = new ProjectFilter({ keyword: 'Pintos' })
  const manager = createDefaultSectionManager()

  manager.toggleSection('activities')
  assert.throws(() => manager.toggleSection('unknown-section'))
  assert.throws(() =>
    manager.registerSection({
      key: 'projects',
      step: '08 · DUP',
      title: 'Duplicate',
      order: 8
    })
  )

  filter.reset()
  assert.equal(catalog.query(filter).matchedCount, 4)
  assert.equal(manager.isExpanded('activities'), false)
})

test('확장 및 기존 콘텐츠 보존: 새 섹션을 등록해 동일하게 조작할 수 있고 기존 포트폴리오 데이터가 보존된다', () => {
  const manager = createDefaultSectionManager()
  manager.registerSection({
    key: 'awards',
    step: '08 · AWARDS',
    title: 'Honors & Awards',
    order: 7
  })

  assert.equal(manager.isExpanded('awards'), true)
  manager.toggleSection('awards')
  assert.equal(manager.isExpanded('awards'), false)

  assert.equal(SKILLS.length, 21)
  assert.equal(ACTIVITIES.length, 3)
  assert.equal(JOURNEY_STEPS.length, 4)
  assert.equal(CONTACTS.length, 3)
})
