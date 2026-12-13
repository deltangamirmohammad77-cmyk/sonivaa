import React from 'react'
import { gradientFor, initialsFor } from '../utils/avatar.js'

export default function Avatar({ name, shape = 'square', icon = null, image = null }) {
  return (
    <div
      className={'avatar avatar-' + shape}
      style={{
        background: gradientFor(name),
        overflow: 'hidden',
      }}
      role="img"
      aria-label={name}
    >
      {image ? (
        <img
          src={image}
          alt={name}
          loading="lazy"
          referrerPolicy="no-referrer"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      ) : (
        <span className="avatar-initials">{initialsFor(name)}</span>
      )}
      {icon && <span className="avatar-icon">{icon}</span>}
    </div>
  )
}
