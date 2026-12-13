import React, { createContext, useContext, useEffect, useRef, useState } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [current, setCurrent] = useState(null) 
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0) 

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    function onTime() {
      if (audio.duration) setProgress(audio.currentTime / audio.duration)
    }
    function onEnd() {
      setIsPlaying(false)
      setProgress(0)
    }

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
    }
  }, [])

  function play(item) {
    const audio = audioRef.current
    if (!audio) return

    if (current && current.id === item.id) {
      
      togglePlay()
      return
    }

    setCurrent(item)
    setProgress(0)
    audio.src = item.audio
    audio.play()
    setIsPlaying(true)
  }

  function togglePlay() {
    const audio = audioRef.current
    if (!audio || !current) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  function seek(fraction) {
    const audio = audioRef.current
    if (!audio || !audio.duration) return
    audio.currentTime = fraction * audio.duration
    setProgress(fraction)
  }

  const value = { current, isPlaying, progress, play, togglePlay, seek }

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" />
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider')
  return ctx
}
