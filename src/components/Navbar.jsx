import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '../data'
import { applyTheme, getInitialTheme } from '../theme'
import { BrandLogo } from './BrandLogo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState(getInitialTheme)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const elements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] },
    )

    for (const el of elements) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const go = (id) => {
    setOpen(false)
    setActiveId(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <header className={`nav-shell ${scrolled ? 'nav-shell--scrolled' : ''}`}>
      <nav className="nav glass-panel" aria-label="Primary">
        <button
          type="button"
          className="nav-brand"
          onClick={() => go('home')}
        >
          <BrandLogo className="nav-logo" />
          <span className="nav-brand-name">Balakrishnan A</span>
        </button>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                className={activeId === link.id ? 'nav-link--active' : ''}
                aria-current={activeId === link.id ? 'location' : undefined}
                onClick={() => go(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-mobile glass-panel">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={activeId === link.id ? 'nav-mobile--active' : ''}
              onClick={() => go(link.id)}
            >
              {link.label}
            </button>
          ))}
          <button type="button" onClick={toggleTheme} className="nav-mobile-theme">
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      )}
    </header>
  )
}
