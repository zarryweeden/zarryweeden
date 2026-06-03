import React, { useEffect } from 'react'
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

const Navigation = (props) => {
  useEffect(() => {
    const toggle = document.getElementById('mobile-menu-toggle')
    const close = document.getElementById('mobile-menu-close')
    const overlay = document.getElementById('mobile-overlay')

    if (!toggle || !close || !overlay) return

    const openMenu = () => {
      overlay.setAttribute('aria-hidden', 'false')
      toggle.setAttribute('aria-expanded', 'true')
      overlay.classList.add('is-open')
    }

    const closeMenu = () => {
      overlay.setAttribute('aria-hidden', 'true')
      toggle.setAttribute('aria-expanded', 'false')
      overlay.classList.remove('is-open')
    }

    toggle.addEventListener('click', openMenu)
    close.addEventListener('click', closeMenu)

    return () => {
      toggle.removeEventListener('click', openMenu)
      close.removeEventListener('click', closeMenu)
    }
  }, [])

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
          <button
            id="mobile-menu-toggle"
            aria-label="Open Menu"
            aria-controls="mobile-overlay"
            aria-expanded="false"
            className="navigation-mobile-toggle"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M4 6h16M4 12h16M4 18h16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobile-overlay" aria-hidden="true" className="navigation-mobile-overlay">
        <div className="navigation-overlay-header">
          <div className="navigation-logo-link">
            <div className="navigation-logo-icon">
              <LogoIcon />
            </div>
            <span className="navigation-brand-name section-title">Zarry Weeden</span>
          </div>
          <button
            id="mobile-menu-close"
            aria-label="Close Menu"
            className="navigation-mobile-close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" rx="2" width="18" height="18" />
              <path d="M9 16l3-3l3 3" />
            </svg>
          </button>
        </div>
        <div className="navigation-overlay-content">
          <ul className="navigation-overlay-links">
            <li>
              <a href="/"><div className="navigation-overlay-link"><span>Portfolio</span></div></a>
            </li>
            <li>
              <a href="/"><div className="navigation-overlay-link"><span>AI/ML Solutions</span></div></a>
            </li>
            <li>
              <a href="/"><div className="navigation-overlay-link"><span>Technical Stack</span></div></a>
            </li>
            <li>
              <a href="/"><div className="navigation-overlay-link"><span>Case Studies</span></div></a>
            </li>
            <li>
              <a href="/"><div className="navigation-overlay-link"><span>Contact Me</span></div></a>
            </li>
          </ul>
          <div className="navigation-overlay-footer">
            <p className="section-content">Building the future with intelligent code.</p>
            <a href="/">
              <div className="btn-lg btn-primary btn"><span>Hire Zarry</span></div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navigation