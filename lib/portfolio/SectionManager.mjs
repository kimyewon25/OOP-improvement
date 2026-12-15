function requireNonEmpty(value, fieldName) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${fieldName} 값은 비어 있을 수 없습니다.`)
  }
  return value.trim()
}

export class SectionState {
  #key
  #step
  #title
  #order
  #expanded
  #openDetailIds = new Set()

  constructor({ key, step, title, order = 0, expanded = true } = {}) {
    this.#key = requireNonEmpty(key, 'section.key')
    this.#step = requireNonEmpty(step, 'section.step')
    this.#title = requireNonEmpty(title, 'section.title')

    if (typeof order !== 'number' || !Number.isFinite(order) || order < 0) {
      throw new Error('section.order 값은 0 이상의 숫자여야 합니다.')
    }
    if (typeof expanded !== 'boolean') {
      throw new Error('section.expanded 값은 boolean이어야 합니다.')
    }

    this.#order = order
    this.#expanded = expanded
  }

  get key() {
    return this.#key
  }

  get step() {
    return this.#step
  }

  get title() {
    return this.#title
  }

  get order() {
    return this.#order
  }

  get expanded() {
    return this.#expanded
  }

  toggle() {
    this.#expanded = !this.#expanded
    return this.#expanded
  }

  setExpanded(expanded) {
    if (typeof expanded !== 'boolean') {
      throw new Error('펼침 상태는 boolean 값이어야 합니다.')
    }
    this.#expanded = expanded
  }

  toggleDetail(itemId) {
    const id = requireNonEmpty(itemId, 'itemId')
    if (this.#openDetailIds.has(id)) {
      this.#openDetailIds.delete(id)
      return false
    }
    this.#openDetailIds.add(id)
    return true
  }

  isDetailOpen(itemId) {
    if (typeof itemId !== 'string') {
      return false
    }
    return this.#openDetailIds.has(itemId.trim())
  }
}

export class SectionManager {
  #sections = new Map()

  constructor(initialSections = []) {
    if (!Array.isArray(initialSections)) {
      throw new Error('초기 섹션 목록은 배열이어야 합니다.')
    }
    for (const section of initialSections) {
      this.registerSection(section)
    }
  }

  registerSection(sectionConfig) {
    const section =
      sectionConfig instanceof SectionState
        ? sectionConfig
        : new SectionState(sectionConfig)

    if (this.#sections.has(section.key)) {
      throw new Error(`이미 등록된 섹션 키입니다: ${section.key}`)
    }
    this.#sections.set(section.key, section)
    return section
  }

  #getRequiredSection(sectionKey) {
    if (typeof sectionKey !== 'string' || !this.#sections.has(sectionKey.trim())) {
      throw new Error(`등록되지 않은 섹션입니다: ${sectionKey}`)
    }
    return this.#sections.get(sectionKey.trim())
  }

  hasSection(sectionKey) {
    return typeof sectionKey === 'string' && this.#sections.has(sectionKey.trim())
  }

  getSection(sectionKey) {
    return this.#getRequiredSection(sectionKey)
  }

  getSections() {
    return [...this.#sections.values()].sort((a, b) => a.order - b.order)
  }

  isExpanded(sectionKey) {
    return this.#getRequiredSection(sectionKey).expanded
  }

  toggleSection(sectionKey) {
    return this.#getRequiredSection(sectionKey).toggle()
  }

  setSectionExpanded(sectionKey, expanded) {
    this.#getRequiredSection(sectionKey).setExpanded(expanded)
  }

  isDetailOpen(sectionKey, itemId) {
    return this.#getRequiredSection(sectionKey).isDetailOpen(itemId)
  }

  toggleDetail(sectionKey, itemId) {
    return this.#getRequiredSection(sectionKey).toggleDetail(itemId)
  }
}
