import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { CategoryFilters } from '@/components/CategoryFilters'
import { IntroScreen } from '@/components/IntroScreen'
import { ProjectList } from '@/components/ProjectList'
import { Header } from '@/components/layout/Header'
import { categories } from '@/data/projects'
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic'
import { useProjects } from '@/hooks/useProjects'
import { useSound } from '@/hooks/useSound'

export default function App() {
  const [hasEntered, setHasEntered] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredProjects = useProjects(selectedCategory, searchQuery)
  const { play } = useSound({})
  const { start: startMusic } = useBackgroundMusic()

  const handleEnter = () => {
    setHasEntered(true)
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {!hasEntered && (
          <IntroScreen
            key="intro"
            onEnter={handleEnter}
            onMusicStart={startMusic}
          />
        )}
      </AnimatePresence>

      {hasEntered && (
        <motion.div
          className="min-h-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Header searchValue={searchQuery} onSearchChange={setSearchQuery} />

          <main className="mx-auto max-w-6xl px-4 py-8">
            <div className="mb-8">
              <CategoryFilters
                categories={categories}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </div>

            <ProjectList
              projects={filteredProjects}
              onSoundClick={() => play('click')}
            />
          </main>
        </motion.div>
      )}
    </>
  )
}
