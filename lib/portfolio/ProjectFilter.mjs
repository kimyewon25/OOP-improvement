export const SORT_MODES = [
  'default',
  'title-asc',
  'title-desc',
  'highlight-first'
]

export class ProjectFilter {
  #keyword = ''
  #selectedTags = []
  #category = 'all'
  #sortBy = 'default'

  constructor({
    keyword = '',
    selectedTags = [],
    category = 'all',
    sortBy = 'default'
  } = {}) {
    this.setKeyword(keyword)
    this.setCategory(category)
    this.setSortBy(sortBy)

    if (!Array.isArray(selectedTags)) {
      throw new Error('selectedTags는 배열이어야 합니다.')
    }
    for (const tag of selectedTags) {
      this.toggleTag(tag)
    }
  }

  get keyword() {
    return this.#keyword
  }

  get selectedTags() {
    return [...this.#selectedTags]
  }

  get category() {
    return this.#category
  }

  get sortBy() {
    return this.#sortBy
  }

  setKeyword(keyword) {
    if (typeof keyword !== 'string') {
      throw new Error('검색어는 문자열이어야 합니다.')
    }
    this.#keyword = keyword
  }

  setCategory(category) {
    if (typeof category !== 'string' || category.trim() === '') {
      throw new Error('카테고리는 비어 있을 수 없습니다.')
    }
    const trimmed = category.trim()
    this.#category = trimmed.toLowerCase() === 'all' ? 'all' : trimmed
  }

  toggleTag(tag) {
    if (typeof tag !== 'string' || tag.trim() === '') {
      throw new Error('태그는 비어 있을 수 없습니다.')
    }
    const trimmed = tag.trim()
    const lower = trimmed.toLowerCase()
    const exists = this.#selectedTags.some(item => item.toLowerCase() === lower)

    if (exists) {
      this.#selectedTags = this.#selectedTags.filter(
        item => item.toLowerCase() !== lower
      )
    } else {
      this.#selectedTags = [...this.#selectedTags, trimmed]
    }
  }

  setSortBy(sortBy) {
    if (typeof sortBy !== 'string' || !SORT_MODES.includes(sortBy)) {
      throw new Error(`지원하지 않는 정렬 방식입니다: ${sortBy}`)
    }
    this.#sortBy = sortBy
  }

  reset() {
    this.#keyword = ''
    this.#selectedTags = []
    this.#category = 'all'
    this.#sortBy = 'default'
  }

  isDefault() {
    return (
      this.#keyword.trim() === '' &&
      this.#selectedTags.length === 0 &&
      this.#category === 'all' &&
      this.#sortBy === 'default'
    )
  }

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
    if (
      this.#category !== 'all' &&
      project.category.toLowerCase() !== this.#category.toLowerCase()
    ) {
      return false
    }
    return true
  }

  sort(projects) {
    return [...projects].sort((a, b) => {
      switch (this.#sortBy) {
        case 'title-asc':
          return a.title.localeCompare(b.title, 'en') || a.order - b.order
        case 'title-desc':
          return b.title.localeCompare(a.title, 'en') || a.order - b.order
        case 'highlight-first':
          return b.priorityScore - a.priorityScore || a.order - b.order
        case 'default':
        default:
          return a.order - b.order
      }
    })
  }
}
