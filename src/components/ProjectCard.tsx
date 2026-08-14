import { motion } from 'framer-motion'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  index: number
  onSoundClick?: () => void
}

export function ProjectCard({ project, index, onSoundClick }: ProjectCardProps) {
  const handleClick = () => {
    onSoundClick?.()
    if (project.link) window.open(project.link, '_blank')
  }

  return (
    <motion.article
      className="group relative flex min-h-[200px] cursor-pointer overflow-hidden rounded-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.4 }}
      whileHover={{ scale: 1.01 }}
      onClick={handleClick}
    >
      {/* Background media */}
      <div className="absolute inset-0">
        {project.mediaType === 'video' ? (
          <video
            src={project.media}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            muted
            loop
            playsInline
            autoPlay
          />
        ) : (
          <img
            src={project.media}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 flex w-full flex-col justify-between p-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            {project.title}
          </h2>
          <p className="mt-1 text-sm text-neutral-300">{project.tagline}</p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg text-neutral-400">
            {project.score != null ? project.score : '—'}
          </span>
          {project.link && (
            <span className="text-2xl opacity-80 transition-opacity group-hover:opacity-100">
              ✈️
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
