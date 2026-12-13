import React from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { podcasts } from '../data/musicData.js'
import { usePlayer } from '../context/PlayerContext.jsx'
import Avatar from '../components/Avatar.jsx'

export default function PodcastDetail() {
  const { id } = useParams()
  const podcast = podcasts.find((p) => p.id === id)
  const { current, isPlaying, play } = usePlayer()

  if (!podcast) return <Navigate to="/podcasts" replace />

  const isCurrent = current?.id === podcast.id

  return (
    <div className="detail-head">
      <Avatar name={podcast.title} shape="square" image={podcast.image} />
      <div>
        <div className="tag-pill">{podcast.episodes} episodes</div>
        <h1>{podcast.title}</h1>
        <p className="detail-meta">Hosted by {podcast.host}</p>
        <p className="detail-bio">{podcast.description}</p>

        <div className="detail-actions">
          <button
            className="btn btn-primary"
            onClick={() =>
              play({ id: podcast.id, title: podcast.title, subtitle: `Hosted by ${podcast.host}`, audio: podcast.audio })
            }
          >
            {isCurrent && isPlaying ? '❚❚ Pause latest episode' : '▶ Play latest episode'}
          </button>
        </div>
      </div>
    </div>
  )
}
