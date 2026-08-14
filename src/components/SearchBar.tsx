import { motion } from 'framer-motion'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Lavender search' }: SearchBarProps) {
  return (
    <motion.div
      className="flex items-center gap-2 rounded-2xl bg-neutral-800/80 px-4 py-2.5 backdrop-blur-sm"
      whileFocus={{ scale: 1.01 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
    >
      <span className="text-neutral-500">🔍</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-w-[180px] bg-transparent text-white placeholder-neutral-500 focus:outline-none"
      />
    </motion.div>
  )
}
