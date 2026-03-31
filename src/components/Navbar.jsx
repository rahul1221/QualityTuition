import { useState } from 'react'
import logo from '../assets/logo.png'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo" onClick={closeMenu}>
        <img src={logo} alt="Quality Tuition Logo" />
        <span style={{
          marginLeft: '10px',
          fontWeight: '700',
          fontSize: '1.3rem',
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>Quality Tuition</span>
      </a>
      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li><a href="#home" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About Us</a></li>
        <li><a href="#services" onClick={closeMenu}>Our Services</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact Us</a></li>
      </ul>
      <div className="hamburger" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  )
}

export default Navbar
