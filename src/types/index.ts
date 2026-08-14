export interface Project {
  id: string
  title: string
  tagline: string
  categories: string[]
  media: string
  mediaType: 'image' | 'video' | 'gif'
  link?: string
  score?: number
}

export interface Category {
  slug: string
  label: string
  count: number
  color?: string
}
