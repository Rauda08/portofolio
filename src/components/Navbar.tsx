import { useEffect, useState } from "react"
import cv from "../imports/Raudatul_Jannah_CV.pdf"
const links = [
  ["About", "about"],
  ["Expertise", "skills"],
  ["Journey", "experience"],
  ["Work", "projects"],
  ["Gallery", "gallery"],
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "dark"
    } catch {
      return false
    }
  })
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    try {
      localStorage.setItem("portfolio-theme", dark ? "dark" : "light")
    } catch {
      /* The theme still works when storage is unavailable. */
    }
  }, [dark])
  useEffect(() => {
    const update = () =>
      setProgress(
        scrollY /
          Math.max(1, document.documentElement.scrollHeight - innerHeight),
      )
    update()
    window.addEventListener("scroll", update, { passive: true })
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", escape)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("keydown", escape)
    }
  }, [])
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav className="container nav" aria-label="Main navigation">
        <a
          className="wordmark"
          href="#home"
          aria-label="Raudatul Jannah — home"
        >
          rauda<span>.</span>
        </a>
        <div className="desktop-nav">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="nav-contact" href="#contact">
            Let’s talk
          </a>
          <button
            className="theme-toggle"
            onClick={() => setDark((value) => !value)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={dark}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </>
              ) : (
                <path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z" />
              )}
            </svg>
          </button>
          <button
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close −" : "Menu +"}
          </button>
        </div>
      </nav>
      <nav
        className="mobile-nav"
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href={cv} target="_blank" rel="noopener noreferrer">
          View CV
        </a>
        <a href="#contact" onClick={() => setOpen(false)}>
          Let’s talk
        </a>
      </nav>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  )
}
