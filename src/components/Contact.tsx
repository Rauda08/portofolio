import { useState } from "react"
import Modal from "./Modal"
﻿import { contact } from "../data/contact"
import "./Closing.css"
export default function Contact() {
  const [contactOpen, setContactOpen] = useState(false)
  return (
    <section
      id="contact"
      className="closing-contact"
      aria-labelledby="closing-title"
    >
      <div className="container">
        <p className="closing-label">07 / LET’S CONNECT</p>
        <h2 id="closing-title">Ready to Contribute.</h2>
        <p className="closing-description">
          An Information Technology graduate with hands-on experience in system analysis, UI/UX design, and full-stack web development. Open to full-time opportunities to apply my skills, collaborate with teams, and grow professionally.
        </p>
        <div className="closing-actions">
          <button type="button" className="closing-button closing-button--primary" onClick={() => setContactOpen(true)} aria-haspopup="dialog">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
            Contact Me
          </button>
          <a
            className="closing-button closing-button--secondary"
            href={contact.cv}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View CV
          </a>
        </div>
      </div>

      {contactOpen && (
        <Modal title="Contact Me" onClose={() => setContactOpen(false)}>
          <div className="contact-options contact-buttons">
            <a href={`mailto:${contact.email}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/></svg>
              <span><strong>Gmail</strong><small>{contact.email}</small></span>
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.7 9h3.4v12H3.7V9Zm5.5 0h3.3v1.6h.1c.5-1 1.7-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5V21h-3.4v-6c0-1.4 0-3.1-1.9-3.1s-2.3 1.5-2.3 3V21H9.2V9Z"/></svg>
              <span><strong>LinkedIn</strong><small>Raudatul Jannah</small></span>
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 21v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-1.7-.8-2.2 3-.3 5.8-1.4 5.8-6a4.7 4.7 0 0 0-1.3-3.2c.2-.8.2-2-.3-3.1 0 0-1.1-.3-3.4 1.3a12 12 0 0 0-6 0C6.7 2.2 5.6 2.5 5.6 2.5c-.5 1.1-.5 2.3-.3 3.1A4.7 4.7 0 0 0 4 8.8c0 4.6 2.8 5.7 5.8 6-.5.5-.8 1.2-.8 2.2"/></svg>
              <span><strong>GitHub</strong><small>Rauda08</small></span>
            </a>
          </div>
        </Modal>
      )}
    </section>
  )
}
