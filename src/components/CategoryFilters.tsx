import { motion } from 'framer-motion'

export interface CategoryItem {
  slug: string
  label: string
  count: number
  color?: string
}

interface CategoryFiltersProps {
  categories: CategoryItem[]
  selected: string
  onSelect: (slug: string) => void
}

export function CategoryFilters({ categories, selected, onSelect }: CategoryFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat, i) => (
        <motion.button
          key={cat.slug}
          onClick={() => onSelect(cat.slug)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selected === cat.slug
              ? 'bg-white text-black'
              : `${cat.color || 'bg-neutral-700'} text-white hover:opacity-90`
          }`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * i }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {cat.label} ({cat.count})
        </motion.button>
      ))}
    </div>
  )
}
