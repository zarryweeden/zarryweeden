import React, { useState } from 'react'
import './navigation.css'

const LogoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="m16 18l6-6l-6-6M8 6l-6 6l6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const HamburgerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

const Navigation = (props) => {
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(prev => !prev)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="navigation-container1">
      <nav className="navigation-wrapper">
        <div className="navigation-container">
          <a href="/">
            <div aria-label="ZarryWorks Home" className="navigation-logo-link">
              <div className="navigation-logo-icon">
                <LogoIcon />
              </div>
              <span className="navigation-brand-name section-title">Zarry Weeden</span>
            </div>
          </a>

          <div className="navigation-desktop-menu">
            <ul className="navigation-links-list">
              <li>
                <a href="#projects"><div className="navigation-link"><span>Projects</span></div></a>
              </li>
              <li>
                <a href="#services"><div className="navigation-link"><span>Services</span></div></a>
              </li>
              <li>
                <a href="#about"><div className="navigation-link"><span>About</span></div></a>
              </li>
            </ul>
            <a href="#contact">
              <div className="btn-sm btn-primary btn">
                <span>Let's Connect</span>
              </div>
            </a>
          </div>

          {/* Toggles between hamburger and X */}
          <button
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={menuOpen}
            onClick={toggleMenu}
            className="navigation-mobile-toggle"
          >
            {menuOpen ? <CloseIcon /> : <HamburgerIcon />}
          </button>
        </div>
      </nav>

      {/* Overlay — mounts/unmounts with state */}
      {menuOpen && (
        <div className="navigation-mobile-overlay">
          <div className="navigation-overlay-header">
            <div className="navigation-logo-link">
              <div className="navigation-logo-icon">
                <LogoIcon />
              </div>
              <span className="navigation-brand-name section-title">Zarry Weeden</span>
            </div>
          </div>
          <div className="navigation-overlay-content">
            <ul className="navigation-overlay-links">
              <li>
                <a href="#projects" onClick={closeMenu}>
                  <div className="navigation-overlay-link"><span>Projects</span></div>
                </a>
              </li>
              <li>
                <a href="#services" onClick={closeMenu}>
                  <div className="navigation-overlay-link"><span>Services</span></div>
                </a>
              </li>
              <li>
                <a href="#about" onClick={closeMenu}>
                  <div className="navigation-overlay-link"><span>About</span></div>
                </a>
              </li>
              <li>
                <a href="#contact" onClick={closeMenu}>
                  <div className="navigation-overlay-link"><span>Contact Me</span></div>
                </a>
              </li>
            </ul>
            <div className="navigation-overlay-footer">
              <p className="section-content">Building the future with intelligent code.</p>
              <a href="#contact" onClick={closeMenu}>
                <div className="btn-lg btn-primary btn"><span>Hire Zarry</span></div>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navigation