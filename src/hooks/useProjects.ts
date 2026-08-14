import { useMemo } from 'react'
import { projects } from '@/data/projects'

export function useProjects(selectedCategory: string, searchQuery: string) {
  return useMemo(() => {
    let filtered = [...projects]

    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter((p) =>
        p.categories.some((c) => c.toLowerCase() === selectedCategory.toLowerCase())
      )
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])
}
