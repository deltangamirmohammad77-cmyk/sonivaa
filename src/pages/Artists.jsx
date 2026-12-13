import React from 'react'
import { artists } from '../data/musicData.js'
import { ArtistCard } from '../components/Cards.jsx'

export default function Artists() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Artists</h1>
          <p>Follow artists to keep up with new releases and tour dates.</p>
        </div>
        <span className="tag-pill">{artists.length} artists</span>
      </div>
      <div className="grid">
        {artists.map((a) => (
          <ArtistCard key={a.id} artist={a} />
        ))}
      </div>
    </>
  )
}
