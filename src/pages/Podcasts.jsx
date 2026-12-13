import React from 'react'
import { podcasts } from '../data/musicData.js'
import { PodcastCard } from '../components/Cards.jsx'

export default function Podcasts() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Podcasts</h1>
          <p>Shows about music, production, and the culture around it.</p>
        </div>
        <span className="tag-pill">{podcasts.length} shows</span>
      </div>
      <div className="grid">
        {podcasts.map((p) => (
          <PodcastCard key={p.id} podcast={p} />
        ))}
      </div>
    </>
  )
}
