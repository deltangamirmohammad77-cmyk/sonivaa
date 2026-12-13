import React from 'react'
import { Link } from 'react-router-dom'
import { tracks } from '../data/musicData.js'
import { TrackCard } from '../components/Cards.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function Favorites() {
  const { favoriteIds } = useFavorites()
  const favoriteTracks = tracks.filter((t) => favoriteIds.has(t.id))

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Favorite music</h1>
          <p>Tracks you've marked with ♥. Tap the heart on any track to add or remove it.</p>
        </div>
        <span className="tag-pill">{favoriteTracks.length} saved</span>
      </div>

      {favoriteTracks.length === 0 ? (
        <div className="card" style={{ padding: 28, alignItems: 'flex-start' }}>
          <p style={{ color: 'var(--text-dim)', margin: '0 0 14px' }}>
            No favorites yet. Head over to the home page and heart a few tracks.
          </p>
          <Link className="btn btn-primary" to="/">
            Find tracks
          </Link>
        </div>
      ) : (
        <div className="grid">
          {favoriteTracks.map((t) => (
            <TrackCard key={t.id} track={t} />
          ))}
        </div>
      )}
    </>
  )
}
