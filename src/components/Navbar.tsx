import { useEffect, useState } from 'react'
import cvFile from '../imports/Raudatul_Jannah_CV.pdf'

interface NavbarProps {
  darkMode: boolean
  toggleDark: () => void
}

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ darkMode, toggleDark }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links.map(l => l.href.slice(1))
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const navBase = `fixed top-0 left-0 right-0 z-50 transition-all duration-500`
  const navScrolled = scrolled
    ? 'bg-cream/95 dark:bg-dark-bg/95 backdrop-blur-md border-b border-edge dark:border-dark-edge'
    : 'bg-transparent'

  return (
    <nav className={`${navBase} ${navScrolled}`} aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-[68px]">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-2xl tracking-widest text-charcoal dark:text-[#F5F0EB] hover:text-blush dark:hover:text-blush transition-colors"
          style={{ letterSpacing: '0.2em' }}
        >
          RAUDA
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] tracking-widest uppercase transition-colors ${
                active === l.href.slice(1)
                  ? 'text-blush'
                  : 'text-charcoal/55 dark:text-[#F5F0EB]/55 hover:text-blush dark:hover:text-blush'
              }`}
              style={{ letterSpacing: '0.12em' }}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-5">
          {/* GitHub */}
          <a
            href="https://github.com/Rauda08"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-charcoal/50 dark:text-[#F5F0EB]/50 hover:text-blush dark:hover:text-blush transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>

          {/* View CV */}
          <a
            href={cvFile}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[12px] tracking-widest uppercase px-5 py-2 border border-charcoal/25 dark:border-[#F5F0EB]/25 hover:border-blush hover:text-blush dark:hover:border-blush dark:hover:text-blush text-charcoal/70 dark:text-[#F5F0EB]/70 transition-all duration-300"
            style={{ letterSpacing: '0.12em' }}
          >
            View CV
          </a>

          {/* Theme toggle */}
          <button
            onClick={toggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="text-charcoal/50 dark:text-[#F5F0EB]/50 hover:text-blush dark:hover:text-blush transition-colors"
          >
            {darkMode ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className={`block w-6 h-px bg-charcoal dark:bg-[#F5F0EB] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-px bg-charcoal dark:bg-[#F5F0EB] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-charcoal dark:bg-[#F5F0EB] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-cream dark:bg-dark-bg border-b border-edge dark:border-dark-edge`}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase text-charcoal/65 dark:text-[#F5F0EB]/65 hover:text-blush transition-colors"
              style={{ letterSpacing: '0.12em' }}
            >
              {l.label}
            </a>
          ))}
          <div className="pt-4 border-t border-edge dark:border-dark-edge flex items-center gap-6">
            <a
              href="https://github.com/Rauda08"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-charcoal/55 hover:text-blush transition-colors"
            >
              GitHub ↗
            </a>
            <a
              href={cvFile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-charcoal/55 hover:text-blush transition-colors"
            >
              View CV ↗
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
