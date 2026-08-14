import { AnimatePresence, motion } from 'framer-motion'
import { ProjectCard } from './ProjectCard'
import type { Project } from '@/types'

interface ProjectListProps {
  projects: Project[]
  onSoundClick?: () => void
}

export function ProjectList({ projects, onSoundClick }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <motion.p
        className="py-16 text-center text-neutral-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        No projects found. Try different filters or search.
      </motion.p>
    )
  }

  return (
    <motion.div
      className="space-y-4"
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 0.05 } },
        hidden: {},
      }}
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSoundClick={onSoundClick}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
