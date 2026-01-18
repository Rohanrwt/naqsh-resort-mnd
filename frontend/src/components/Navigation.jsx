import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          NAQSH
        </Link>

        <button 
          className="nav-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><Link to="/rooms">Rooms</Link></li>
          <li><Link to="/group-booking">Group Trips</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li>
            <Link to="/book" className="nav-cta">
              Check Availability
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
