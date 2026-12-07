import { useState } from 'react'
import './Header.css'

/////  PROPS  /////
// currentPage: hash of the open page, the matching link gets aria-current

const linkList = [
  { href: '#/', text: 'Перевірити документ' },
  { href: '#/how', text: 'Як це працює?' },
]

function Header({ currentPage = '#/' }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-inner">
        <a className="header-logo" href="#/">DocIfy</a>

        <button
          type="button"
          className="header-menu-button"
          aria-label="Меню"
          aria-expanded={menuOpen}
          aria-controls="header-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {menuOpen
              ? <path d="M6 6l12 12M18 6L6 18" />
              : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>

        <nav
          id="header-nav"
          className={menuOpen ? 'header-nav header-nav-open' : 'header-nav'}
          aria-label="Основна навігація"
        >
          {linkList.map((link) => (
            <a
              key={link.href}
              className="header-link"
              href={link.href}
              aria-current={currentPage === link.href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.text}
            </a>
          ))}
          <a className="header-login" href="#/login" onClick={() => setMenuOpen(false)}>Вхід для організацій</a>
        </nav>
      </div>
    </header>
  )
}

export default Header