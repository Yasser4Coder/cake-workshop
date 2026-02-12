import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#workshops', label: 'Workshops' },
  { href: '#featured', label: 'Featured' },
]

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { darkTheme, toggleTheme } = useTheme()

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header" id="header">
      <nav className="nav container">
        <a href="#home" className="nav_logo">
          <img src="/assets/img/cake_logo.png" alt="logo" />
          Cake Workshop
        </a>

        <div className={`nav_menu ${menuOpen ? 'show-menu' : ''}`} id="nav-menu">
          <ul className="nav_list">
            {navLinks.map(({ href, label }) => (
              <li key={href} className="nav_item">
                <a
                  href={href}
                  className={`nav_link ${activeSection === href.slice(1) ? 'active-link' : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav_close" id="nav-close" onClick={closeMenu} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && closeMenu()}>
            <i className="ri-close-line" />
          </div>

          <img src="/assets/img/leaf-branch-4.png" alt="" className="nav_img-1" />
          <img src="/assets/img/leaf-branch-3.png" alt="" className="nav_img-2" />
        </div>

        <div className="nav_buttons">
          <i
            className={darkTheme ? 'ri-sun-line change-theme' : 'ri-moon-line change-theme'}
            id="theme-button"
            onClick={toggleTheme}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && toggleTheme()}
            aria-label="Toggle theme"
          />
          <div
            className="nav_toggle"
            id="nav-toggle"
            onClick={() => setMenuOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setMenuOpen(true)}
            aria-label="Open menu"
          >
            <i className="ri-apps-2-line" />
          </div>
        </div>
      </nav>
    </header>
  )
}
