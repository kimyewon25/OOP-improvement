function requireText(value, fieldName) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`${fieldName} 값은 비어 있을 수 없습니다.`)
  }
  return value.trim()
}

function optionalText(value, fieldName) {
  if (value === null || value === undefined || value === '') {
    return null
  }
  return requireText(value, fieldName)
}

function normalizeTextList(items, fieldName, { allowEmpty = true } = {}) {
  if (!Array.isArray(items)) {
    throw new Error(`${fieldName} 값은 배열이어야 합니다.`)
  }
  if (!allowEmpty && items.length === 0) {
    throw new Error(`${fieldName} 항목이 최소 1개 이상 필요합니다.`)
  }

  const seen = new Set()
  const result = []
  for (const item of items) {
    const text = requireText(item, fieldName)
    const key = text.toLowerCase()
    if (!seen.has(key)) {
      seen.add(key)
      result.push(text)
    }
  }
  return result
}

function validateHttpUrl(href) {
  const trimmed = requireText(href, 'link.href')
  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new Error(`유효하지 않은 URL 형식입니다: ${href}`)
  }
  if (
    (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') ||
    parsed.hostname.trim() === ''
  ) {
    throw new Error(`http 또는 https 링크만 허용됩니다: ${href}`)
  }
  return trimmed
}

export class Project {
  #id
  #title
  #subtitle
  #summary
  #category
  #categoryBadge
  #statusBadge
  #statusColorScheme
  #recognition
  #highlights
  #links
  #tags
  #awarded
  #order

  constructor(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('프로젝트 생성 데이터는 객체여야 합니다.')
    }

    this.#id = requireText(data.id, 'id')
    this.#title = requireText(data.title, 'title')
    this.#subtitle = requireText(data.subtitle, 'subtitle')
    this.#summary = requireText(data.summary, 'summary')
    this.#category = requireText(data.category, 'category')
    this.#categoryBadge = requireText(data.categoryBadge, 'categoryBadge')
    this.#statusBadge = optionalText(data.statusBadge, 'statusBadge')
    this.#statusColorScheme = data.statusColorScheme
      ? requireText(data.statusColorScheme, 'statusColorScheme')
      : 'purple'
    this.#recognition = optionalText(data.recognition, 'recognition')
    this.#highlights = normalizeTextList(data.highlights, 'highlights', {
      allowEmpty: false
    })
    this.#tags = normalizeTextList(data.tags ?? [], 'tags', {
      allowEmpty: true
    })

    if (!Array.isArray(data.links ?? [])) {
      throw new Error('links 값은 배열이어야 합니다.')
    }
    this.#links = (data.links ?? []).map(link => {
      if (!link || typeof link !== 'object') {
        throw new Error('링크 항목은 객체여야 합니다.')
      }
      return {
        label: requireText(link.label, 'link.label'),
        href: validateHttpUrl(link.href),
        variant: link.variant ? requireText(link.variant, 'link.variant') : 'solid',
        external: link.external ?? true
      }
    })

    if (typeof (data.awarded ?? false) !== 'boolean') {
      throw new Error('awarded 값은 boolean이어야 합니다.')
    }
    this.#awarded = data.awarded ?? false

    const order = data.order ?? 0
    if (typeof order !== 'number' || !Number.isFinite(order) || order < 0) {
      throw new Error('order 값은 0 이상의 숫자여야 합니다.')
    }
    this.#order = order
  }

  get id() {
    return this.#id
  }

  get title() {
    return this.#title
  }

  get subtitle() {
    return this.#subtitle
  }

  get summary() {
    return this.#summary
  }

  get category() {
    return this.#category
  }

  get categoryBadge() {
    return this.#categoryBadge
  }

  get statusBadge() {
    return this.#statusBadge
  }

  get statusColorScheme() {
    return this.#statusColorScheme
  }

  get recognition() {
    return this.#recognition
  }

  get highlights() {
    return [...this.#highlights]
  }

  get links() {
    return this.#links.map(link => ({ ...link }))
  }

  get tags() {
    return [...this.#tags]
  }

  get awarded() {
    return this.#awarded
  }

  get order() {
    return this.#order
  }

  get priorityScore() {
    return (this.#awarded ? 100 : 0) + (this.#links.length > 0 ? 10 : 0)
  }

  hasTag(tag) {
    if (typeof tag !== 'string' || tag.trim() === '') {
      return false
    }
    const target = tag.trim().toLowerCase()
    return this.#tags.some(item => item.toLowerCase() === target)
  }

  matchesKeyword(keyword) {
    if (typeof keyword !== 'string') {
      return false
    }
    const query = keyword.trim().toLowerCase()
    if (query === '') {
      return true
    }

    const targets = [
      this.#title,
      this.#subtitle,
      this.#summary,
      this.#category,
      this.#categoryBadge,
      this.#recognition ?? '',
      ...this.#tags,
      ...this.#highlights
    ]
    return targets.some(text => text.toLowerCase().includes(query))
  }
}
