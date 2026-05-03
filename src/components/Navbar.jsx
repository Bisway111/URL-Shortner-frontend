import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Zap, BarChart2, Moon, Sun, Menu, X } from 'lucide-react'

const Navbar = ({ isDark, toggleDark }) => {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  const links = [
    { to: '/', label: 'Shorten', icon: <Zap size={14} /> },
    { to: '/analytics', label: 'Analytics', icon: <BarChart2 size={14} /> },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo" id="nav-logo">
          <div className="nav-logo-icon">
            <Zap size={17} fill="white" color="white" />
          </div>
          <span>SnipURL</span>
        </Link>

        {/* Desktop */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <div className="nav-links" style={{ display: 'none' }} id="desktop-nav">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`nav-link ${pathname === l.to ? 'active' : ''}`}
                id={`nav-${l.label.toLowerCase()}`}>
                {l.icon}{l.label}
              </Link>
            ))}
            <div className="nav-divider" />
          </div>
          <button id="dark-toggle" onClick={toggleDark} className="btn-icon" aria-label="Toggle dark mode">
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button id="mobile-menu" className="btn-icon" onClick={() => setOpen(!open)}
            style={{ marginLeft: '0.25rem' }} aria-label="Menu">
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-nav anim-fade-in">
          {links.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
              className={`nav-link ${pathname === l.to ? 'active' : ''}`}>
              {l.icon}{l.label}
            </Link>
          ))}
        </div>
      )}

      {/* Desktop links via media query override */}
      <style>{`
        @media (min-width: 600px) {
          #desktop-nav { display: flex !important; }
          #mobile-menu { display: none !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar
