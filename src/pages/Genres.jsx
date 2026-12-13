import React from 'react'
import { genres } from '../data/musicData.js'
import { GenreCard } from '../components/Cards.jsx'

export default function Genres() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Genres</h1>
          <p>Pick a sound and jump into tracks, artists, and podcasts around it.</p>
        </div>
        <span className="tag-pill">{genres.length} genres</span>
      </div>
      <div className="grid">
        {genres.map((g) => (
          <GenreCard key={g.id} genre={g} />
        ))}
      </div>
    </>
  )
}
