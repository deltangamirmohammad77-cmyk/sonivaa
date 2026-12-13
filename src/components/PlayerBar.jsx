import React from 'react'
import { usePlayer } from '../context/PlayerContext.jsx'
import Avatar from './Avatar.jsx'

export default function PlayerBar() {
  const { current, isPlaying, progress, togglePlay, seek } = usePlayer()

  if (!current) return null

  function handleSeek(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const fraction = (e.clientX - rect.left) / rect.width
    seek(Math.min(1, Math.max(0, fraction)))
  }

  return (
    <div className="player-bar">
      <div className="player-track">
        <Avatar name={current.title} shape="square" />
        <div className="player-track-text">
          <div className="player-title">{current.title}</div>
          <div className="player-subtitle">{current.subtitle}</div>
        </div>
      </div>

      <div className="player-controls">
        <button className="player-play" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? '❚❚' : '▶'}
        </button>
        <div className="player-progress" onClick={handleSeek}>
          <div className="player-progress-fill" style={{ width: `${progress * 100}%` }} />
        </div>
      </div>
    </div>
  )
}
