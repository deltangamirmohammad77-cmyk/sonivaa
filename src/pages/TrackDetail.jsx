import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { tracks, artists, spotifySearchUrl } from '../data/musicData.js'
import { usePlayer } from '../context/PlayerContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Avatar from '../components/Avatar.jsx'

export default function TrackDetail() {
  const { id } = useParams()
  const track = tracks.find((t) => t.id === id)
  const { current, isPlaying, play } = usePlayer()
  const { isFavorite, toggleFavorite } = useFavorites()

  if (!track) return <Navigate to="/" replace />

  const artist = artists.find((a) => a.id === track.artistId)
  const isCurrent = current?.id === track.id
  const active = isFavorite(track.id)

  return (
    <div className="detail-head">
      <Avatar name={track.title} shape="square" image={artist?.image} />
      <div>
        <div className="tag-pill">{track.duration}</div>
        <h1>{track.title}</h1>
        {artist && (
          <p className="detail-meta">
            by{' '}
            <Link to={`/artists/${artist.id}`} style={{ color: 'var(--cyan)' }}>
              {artist.name}
            </Link>
          </p>
        )}

        <div className="detail-actions">
          <button
            className="btn btn-primary"
            onClick={() => play({ id: track.id, title: track.title, subtitle: track.artist, audio: track.audio })}
          >
            {isCurrent && isPlaying ? '❚❚ Pause preview' : '▶ Play preview'}
          </button>
          <a
            className="btn btn-ghost"
            href={spotifySearchUrl(track.artist, track.title)}
            target="_blank"
            rel="noreferrer"
          >
            Listen on Spotify ↗
          </a>
          <button className="btn btn-ghost" onClick={() => toggleFavorite(track.id)}>
            {active ? '♥ Saved' : '♡ Save to favorites'}
          </button>
        </div>
      </div>
    </div>
  )
}
