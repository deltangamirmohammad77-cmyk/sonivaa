import React from 'react'
import { Link } from 'react-router-dom'
import { tracks, artists, podcasts } from '../data/musicData.js'
import { TrackCard, ArtistCard, PodcastCard } from '../components/Cards.jsx'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Turn up the <em>signal</em>.
          </h1>
          <p>
            Track your favorite songs, follow new artists, and queue up podcasts —
            all in one dark, neon-lit console built for late-night listening.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/signup">
              Create account
            </Link>
            <Link className="btn btn-ghost" to="/artists">
              Browse artists
            </Link>
          </div>
        </div>
        <div className="waveform" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <i key={i} style={{ height: `${18 + Math.abs(Math.sin(i * 0.7)) * 80}%` }} />
          ))}
        </div>
      </section>

      <div className="section-title">
        <h2>Trending tracks</h2>
        <span className="count mono">{tracks.length} tracks</span>
      </div>
      <div className="grid">
        {tracks.slice(0, 4).map((t) => (
          <TrackCard key={t.id} track={t} />
        ))}
      </div>

      <div className="section-title">
        <h2>Artists to follow</h2>
        <span className="count mono">{artists.length} artists</span>
      </div>
      <div className="grid">
        {artists.slice(0, 4).map((a) => (
          <ArtistCard key={a.id} artist={a} />
        ))}
      </div>

      <div className="section-title">
        <h2>Podcasts on rotation</h2>
        <span className="count mono">{podcasts.length} shows</span>
      </div>
      <div className="grid">
        {podcasts.slice(0, 3).map((p) => (
          <PodcastCard key={p.id} podcast={p} />
        ))}
      </div>
    </>
  )
}
