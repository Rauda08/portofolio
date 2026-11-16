import PreviewIcon from "./PreviewIcon"
﻿import { useState } from "react"
import SectionHeading from "./SectionHeading"
import Lightbox from "./Lightbox"
import { certificates } from "../data/certificates"

export default function Certifications() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading
          number="06"
          label="Certificates"
          title="Certifications & participation."
        >
          Certificates from professional learning, internships, and campus
          activities.
        </SectionHeading>
        <div className="cert-grid">
          {certificates.slice(0, 2).map((cert, index) => (
            <button
              className="cert-card"
              key={cert.caption}
              onClick={() => setSelected(index)}
              aria-label={`Enlarge ${cert.caption}`}
            >
              <div className="cert-image">
                <img src={cert.src} alt={cert.alt} loading="lazy" />
                <span aria-hidden="true"><PreviewIcon /></span>
              </div>
              <div>
                <span className="eyebrow">
                  {cert.issuer} / {cert.date}
                </span>
                <h3>{cert.caption}</h3>
              </div>
            </button>
          ))}
        </div>
        <div className="other-cert-grid all-certificates">
          {certificates.slice(2).map((cert, index) => (
            <button
              key={cert.caption}
              onClick={() => setSelected(index + 2)}
              aria-label={`Enlarge ${cert.caption}`}
            >
              <img src={cert.src} alt={cert.alt} loading="lazy" />
              <h3>{cert.caption}</h3>
              <p>
                {cert.issuer} · {cert.date}
              </p>
            </button>
          ))}
        </div>
      </div>
      {selected !== null && (
        <Lightbox
          items={certificates}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}
