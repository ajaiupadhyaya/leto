import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface IntroScreenProps {
  onEnter: () => void
  onMusicStart?: () => void
}

export function IntroScreen({ onEnter, onMusicStart }: IntroScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const handleClick = useCallback(() => {
    if (!videoRef.current || hasStarted) return
    videoRef.current.play()
    setHasStarted(true)
    onMusicStart?.()
  }, [hasStarted, onMusicStart])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => {
      onEnter()
    }

    video.addEventListener('ended', handleEnded)
    return () => video.removeEventListener('ended', handleEnded)
  }, [onEnter])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <video
        ref={videoRef}
        src="/media/asset2.mov"
        className="h-full w-full object-contain"
        muted={false}
        loop={false}
        playsInline
        preload="auto"
      />

      {/* Clickable overlay - click the red text (center) to play video and enter */}
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            className="absolute inset-0 cursor-pointer"
            onClick={handleClick}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            aria-label="Click to play and enter"
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
