'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowRight, Menu, X } from 'lucide-react'
import { PAGES, SITE_NAME } from '@/lib/site'

function isActive(pathname, path) {
  const normalise = (p) => (p.endsWith('/') ? p : `${p}/`)
  return normalise(pathname) === normalise(path)
}

function NavLinks({ pathname, className, onNavigate }) {
  return PAGES.map(({ path, label }) => {
    const active = isActive(pathname, path)
    return (
      <Link
        key={path}
        href={path}
        className={[className, active ? 'is-active' : null].filter(Boolean).join(' ') || undefined}
        aria-current={active ? 'page' : undefined}
        onClick={onNavigate}
      >
        {label}
      </Link>
    )
  })
}

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  // While the mobile menu is open: close on Escape and lock page scroll.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="lx-nav">
      <div className="lx-wrap">
        <div className="lx-nav__bar">
          <Link href="/" className="lx-logo" onClick={closeMenu}>
            <Image src="/icons/lyranova-mark-light.svg" width={34} height={34} alt="" priority />
            <span>{SITE_NAME}</span>
          </Link>
          <nav className="lx-nav__links" aria-label="Main">
            <NavLinks pathname={pathname} />
          </nav>
          <div className="lx-nav__cta">
            <Link href="/contact/" className="nb-btn nb-btn--accent nb-btn--sm">Get in touch</Link>
          </div>
          <button
            type="button"
            className="lx-nav__toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
        <div id="mobile-menu" className={`lx-nav__panel${menuOpen ? ' is-open' : ''}`}>
          <nav className="lx-nav__mobile-links" aria-label="Mobile">
            <NavLinks pathname={pathname} className="lx-nav__mlink" onNavigate={closeMenu} />
          </nav>
          <Link href="/contact/" className="nb-btn nb-btn--accent nb-btn--lg" onClick={closeMenu}>
            Get in touch
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  )
}
