import { useCallback, useEffect, useRef } from 'react'

const RAINBOW_ROAD_URL = '/media/rainbow-road.m4a'

/**
 * Hook to control background music (Rainbow Road).
 * Start on first user interaction to satisfy browser autoplay policy.
 */
export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const start = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.play().catch(() => {})
      return
    }
    const audio = new Audio(RAINBOW_ROAD_URL)
    audio.loop = true
    audio.volume = 0.6
    audioRef.current = audio
    audio.play().catch(() => {})
  }, [])

  useEffect(() => {
    return () => {
      audioRef.current?.pause()
    }
  }, [])

  return { start }
}
