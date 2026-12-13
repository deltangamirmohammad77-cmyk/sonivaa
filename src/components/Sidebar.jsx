import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/podcasts', label: 'Podcasts' },
  { to: '/favorites', label: 'Favorites' },
  { to: '/artists', label: 'Artists' },
  { to: '/genres', label: 'Genres' },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          SON<span>IVA</span>
        </div>
        <div className="brand-sub">audio console</div>
      </div>

      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end={link.end}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              <span className="nav-bars" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <ul className="nav-list">
        <li>
          <NavLink to="/login" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
            <span className="nav-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Log in
          </NavLink>
        </li>
        <li>
          <NavLink to="/signup" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
            <span className="nav-bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            Sign up
          </NavLink>
        </li>
      </ul>

      <div className="sidebar-footer">
        SONIVA v1.0
        <br />
        built with React Router
      </div>
    </aside>
  )
}
