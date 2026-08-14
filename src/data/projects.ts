import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'Sophia Álvarez',
    tagline: 'Girls own the void',
    categories: ['fashion', 'art'],
    media: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    mediaType: 'image',
    link: 'https://example.com',
    score: 98,
  },
  {
    id: '2',
    title: 'ikoqi',
    tagline: 'asian boy motion',
    categories: ['art', 'personal'],
    media: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    mediaType: 'image',
    link: 'https://ikoqi.com',
    score: 104,
  },
  {
    id: '3',
    title: 'diversostudio',
    tagline: 'home is where the wash is',
    categories: ['tech', 'personal'],
    media: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&q=80',
    mediaType: 'image',
    score: 79,
  },
  {
    id: '4',
    title: 'Lex Maru',
    tagline: 'levels to this shit',
    categories: ['music', 'art'],
    media: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&q=80',
    mediaType: 'image',
    score: 42,
  },
  {
    id: '5',
    title: 'emojimaker',
    tagline: 'draw with emojisss',
    categories: ['tech', 'games'],
    media: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=800&q=80',
    mediaType: 'image',
    score: 47,
  },
]

export const categories = [
  { slug: 'all', label: 'All', count: 233, color: 'bg-sky-200' },
  { slug: 'art', label: 'Art', count: 116, color: 'bg-pink-200' },
  { slug: 'personal', label: 'Personal', count: 93, color: 'bg-purple-200' },
  { slug: 'games', label: 'Games', count: 61, color: 'bg-green-200' },
  { slug: 'tech', label: 'Tech', count: 51, color: 'bg-amber-200' },
  { slug: 'fashion', label: 'Fashion', count: 17, color: 'bg-rose-200' },
  { slug: 'music', label: 'Music', count: 12, color: 'bg-violet-200' },
]
