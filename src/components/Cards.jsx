import React from 'react'
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { spotifySearchUrl, artists } from '../data/musicData.js'
import Avatar from './Avatar.jsx'
import { toast } from 'react-toastify'


export function TrackCard({ track }) {
  const { isFavorite, toggleFavorite } = useFavorites() 
  const { current, isPlaying, play } = usePlayer()
  const active = isFavorite(track.id)
  const isCurrent = current?.id === track.id

  function handlePlay(e) {
    e.preventDefault()
    play({ id: track.id, title: track.title, subtitle: track.artist, audio: track.audio })
  }

  return (
    <Link to={`/tracks/${track.id}`} className="card">
      <div className="card-media">
        <Avatar name={track.title} shape="square" image={artists.find((a) => a.id === track.artistId)?.image} />
        <div className="card-glow" />
        <button
          className={'fav-btn' + (active ? ' active' : '')}
          onClick={(e) => {
            e.preventDefault()
            toggleFavorite(track.id)
            if (active) {
              toast-info(`${track.title} removed from favorites`)
            } else {
              toast.success(`${track.title} added to favorites`)
            }
          }}
          aria-pressed={active}
          aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
          title={active ? 'Remove from favorites' : 'Add to favorites'}
        >
          {active ? '♥' : '♡'}
        </button>
        <button
          className={'play-btn' + (isCurrent && isPlaying ? ' active' : '')}
          onClick={handlePlay}
          aria-label={isCurrent && isPlaying ? 'Pause preview' : 'Play preview'}
          title={isCurrent && isPlaying ? 'Pause preview' : 'Play preview'}
        >
          {isCurrent && isPlaying ? '❚❚' : '▶'}
        </button>
      </div>
      <div className="card-body">
        <div className="card-title">{track.title}</div>
        <div className="card-sub">{track.artist}</div>
        <div className="card-meta">{track.duration}</div>
      </div>
    </Link>
  )
}

export function ArtistCard({ artist }) {
  return (
    <Link to={`/artists/${artist.id}`} className="card">
      <div className="card-media">
        <Avatar name={artist.name} shape="circle" image={artist.image} />
      </div>
      <div className="card-body">
        <div className="card-title">{artist.name}</div>
        <div className="card-sub">{artist.genre}</div>
        <div className="card-meta">{artist.highlight}</div>
      </div>
    </Link>
  )
}

export function PodcastCard({ podcast }) {
  return (
    <Link to={`/podcasts/${podcast.id}`} className="card">
      <div className="card-media">
        <Avatar name={podcast.title} shape="square" image={podcast.image} />
        <div className="card-glow" />
      </div>
      <div className="card-body">
        <div className="card-title">{podcast.title}</div>
        <div className="card-sub">Hosted by {podcast.host}</div>
        <div className="card-meta">{podcast.episodes} episodes</div>
      </div>
    </Link>
  )
}

export function GenreCard({ genre }) {
  return (
    <div className="card card-genre" style={{ background: genre.color, overflow: 'hidden', position: 'relative' }}>
      {genre.image && (
        <img src={genre.image} alt={genre.name} loading="lazy" referrerPolicy="no-referrer" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, opacity: 0.72 }} />
      )}
      <span style={{ position: 'relative', zIndex: 1 }}>{genre.name}</span>
    </div>
  )
}
