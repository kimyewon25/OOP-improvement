import { Project } from './Project.mjs'
import { ProjectFilter } from './ProjectFilter.mjs'

export class ProjectCatalog {
  #projects = []

  constructor(initialProjects = []) {
    if (!Array.isArray(initialProjects)) {
      throw new Error('초기 프로젝트 목록은 배열이어야 합니다.')
    }
    for (const project of initialProjects) {
      this.add(project)
    }
  }

  add(project) {
    if (!(project instanceof Project)) {
      throw new Error('Project 인스턴스만 카탈로그에 등록할 수 있습니다.')
    }
    if (this.#projects.some(existing => existing.id === project.id)) {
      throw new Error(`이미 등록된 프로젝트 ID입니다: ${project.id}`)
    }
    this.#projects.push(project)
    return project
  }

  getById(id) {
    if (typeof id !== 'string') {
      return null
    }
    return this.#projects.find(project => project.id === id.trim()) ?? null
  }

  getAll() {
    return [...this.#projects].sort((a, b) => a.order - b.order)
  }

  getAllTags() {
    const seen = new Set()
    const tags = []
    for (const project of this.getAll()) {
      for (const tag of project.tags) {
        const key = tag.toLowerCase()
        if (!seen.has(key)) {
          seen.add(key)
          tags.push(tag)
        }
      }
    }
    return tags
  }

  getAllCategories() {
    const seen = new Set()
    const categories = []
    for (const project of this.getAll()) {
      const key = project.category.toLowerCase()
      if (!seen.has(key)) {
        seen.add(key)
        categories.push(project.category)
      }
    }
    return categories
  }

  query(filter = new ProjectFilter()) {
    if (!(filter instanceof ProjectFilter)) {
      throw new Error('조회 조건은 ProjectFilter 인스턴스여야 합니다.')
    }

    const baseList = this.getAll()
    if (filter.isDefault()) {
      return {
        items: baseList,
        totalCount: baseList.length,
        matchedCount: baseList.length,
        isFiltered: false
      }
    }

    const matched = baseList.filter(project => filter.matches(project))
    const sorted = filter.sort(matched)

    return {
      items: sorted,
      totalCount: baseList.length,
      matchedCount: sorted.length,
      isFiltered: true
    }
  }
}
