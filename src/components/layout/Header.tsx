import { motion } from 'framer-motion'
import { SearchBar } from '../SearchBar'

interface HeaderProps {
  searchValue: string
  onSearchChange: (v: string) => void
}

export function Header({ searchValue, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800/50 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <SearchBar value={searchValue} onChange={onSearchChange} />
        </div>
        <div className="flex items-center gap-3 text-2xl">
          <motion.span
            className="cursor-pointer opacity-70 transition-opacity hover:opacity-100"
            whileHover={{ scale: 1.2, rotate: 15 }}
            title="Random"
          >
            🎲
          </motion.span>
          <motion.span
            className="cursor-pointer opacity-70 transition-opacity hover:opacity-100"
            whileHover={{ scale: 1.2 }}
            title="Contact"
          >
            👄
          </motion.span>
          <motion.span
            className="cursor-pointer opacity-70 transition-opacity hover:opacity-100"
            whileHover={{ scale: 1.2 }}
            title="Reactions"
          >
            😱
          </motion.span>
        </div>
      </div>
    </header>
  )
}
