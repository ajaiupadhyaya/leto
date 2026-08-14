import { useCallback, useRef } from 'react'

type SoundMap = {
  click?: string
  hover?: string
  enter?: string
}

/**
 * Hook for playing sound effects.
 * Add .mp3 or .ogg files to public/sounds/ and pass paths here.
 * Returns play functions - call them on click/hover as needed.
 */
export function useSound(sounds: SoundMap = {}) {
  const audioRef = useRef<{ [key: string]: HTMLAudioElement }>({})

  const play = useCallback((key: keyof SoundMap) => {
    const src = sounds[key]
    if (!src) return

    try {
      let audio = audioRef.current[key]
      if (!audio) {
        audio = new Audio(src)
        audioRef.current[key] = audio
      }
      audio.currentTime = 0
      audio.volume = 0.4
      audio.play().catch(() => {})
    } catch {
      // Audio failed silently
    }
  }, [sounds])

  return { play }
}
