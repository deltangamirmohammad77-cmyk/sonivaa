import React from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { artists, tracks, spotifySearchUrl } from '../data/musicData.js'
import { usePlayer } from '../context/PlayerContext.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import Avatar from '../components/Avatar.jsx'

export default function ArtistDetail() {
  const { id } = useParams()
  const artist = artists.find((a) => a.id === id)
  const { current, isPlaying, play } = usePlayer()
  const { isFavorite, toggleFavorite } = useFavorites()

  if (!artist) return <Navigate to="/artists" replace />

  const artistTracks = tracks.filter((t) => t.artistId === artist.id)

  return (
    <>
      <div className="detail-head">
        <Avatar name={artist.name} shape="circle" image={artist.image} />
        <div>
          <div className="tag-pill">{artist.genre}</div>
          <h1>{artist.name}</h1>
          <p className="detail-meta">{artist.highlight}</p>
          <p className="detail-bio">{artist.bio}</p>
        </div>
      </div>

      <div className="section-title">
        <h2>Tracks</h2>
        <span className="count mono">{artistTracks.length} tracks</span>
      </div>

      <div className="track-list">
        {artistTracks.map((t) => {
          const isCurrent = current?.id === t.id
          const active = isFavorite(t.id)
          return (
            <div className="track-row" key={t.id}>
              <button
                className={'play-btn-inline' + (isCurrent && isPlaying ? ' active' : '')}
                onClick={() => play({ id: t.id, title: t.title, subtitle: t.artist, audio: t.audio })}
                aria-label={isCurrent && isPlaying ? 'Pause preview' : 'Play preview'}
                title={isCurrent && isPlaying ? 'Pause preview' : 'Play preview'}
              >
                {isCurrent && isPlaying ? '❚❚' : '▶'}
              </button>
              <Link to={`/tracks/${t.id}`} className="track-row-title">
                {t.title}
              </Link>
              <span className="mono track-row-duration">{t.duration}</span>
              <a
                className="track-row-spotify"
                href={spotifySearchUrl(t.artist, t.title)}
                target="_blank"
                rel="noreferrer"
                title="Open the real recording on Spotify"
              >
                Spotify ↗
              </a>
              <button
                className={'fav-btn-inline' + (active ? ' active' : '')}
                onClick={() => toggleFavorite(t.id)}
                aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
              >
                {active ? '♥' : '♡'}
              </button>
            </div>
          )
        })}
      </div>
    </>
  )
}
