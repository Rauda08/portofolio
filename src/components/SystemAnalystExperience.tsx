import { useState } from "react"
import Carousel from "./Carousel"
import Lightbox from "./Lightbox"
import Modal from "./Modal"
import InternshipProjects from "./InternshipProjects"
import { internshipPhotos } from "../data/internshipPhotos"
import type { JourneyEntry } from "../data/journey"
function DetailIcon({ type }: { type: "company" | "calendar" | "document" }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {type === "company" ? (
        <>
          <path d="M4 21V5h10v16M14 9h6v12M2 21h20M7 8h4M7 12h4M7 16h4M17 12v2m0 3v2" />
        </>
      ) : type === "calendar" ? (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 2v6m10-6v6M3 11h18M7 15h2m3 0h2m3 0h1M7 18h2m3 0h2" />
        </>
      ) : (
        <>
          <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />
        </>
      )}
    </svg>
  )
}
export default function SystemAnalystExperience({
  entry,
}: {
  entry: JourneyEntry
}) {
  const [image, setImage] = useState<number | null>(null)
  const [responsibilities, setResponsibilities] = useState(false)
  return (
    <article className="analyst-experience">
      <span className="timeline-dot" />
      <div className="analyst-top">
        <aside className="analyst-date">
          <p className="eyebrow">01 / INTERNSHIP</p>
          <p>{entry.dates}</p>
          <span className="current-tag">CURRENT ROLE</span>
        </aside>
        <div className="analyst-collage">
          <div className="collage-shape" aria-hidden="true" />
          <div className="collage-main">
            <Carousel
              items={internshipPhotos}
              label="System analyst internship moments"
              paused={image !== null}
              onExpand={setImage}
            />
          </div>
          <div className="collage-side">
            {[2, 1].map((index) => (
              <button
                key={index}
                onClick={() => setImage(index)}
                aria-label={`Perbesar ${internshipPhotos[index].caption}`}
              >
                <img
                  src={internshipPhotos[index].src}
                  alt={internshipPhotos[index].alt}
                  loading="lazy"
                />
              </button>
            ))}
          </div>
          <span className="collage-note">
            Internship
            <br />
            Moments
          </span>
          <button className="collage-count" onClick={() => setImage(0)}>
            <DetailIcon type="document" />
            {String(internshipPhotos.length).padStart(2, "0")} Photos
          </button>
        </div>
        <div className="analyst-intro">
          <p className="eyebrow">PROFESSIONAL JOURNEY</p>
          <h3>{entry.role}</h3>
          <p className="analyst-info">
            <DetailIcon type="company" />
            {entry.company}
          </p>
          <p className="analyst-info">
            <DetailIcon type="calendar" />
            {entry.dates}
          </p>
          {entry.overview && <p className="analyst-overview">{entry.overview}</p>}
          <div className="analyst-skills">
            <span>Business Analysis</span>
            <span>Requirement Documentation</span>
            <span>Figma Mockups</span>
          </div>
          <button
            className="button analyst-cta"
            onClick={() => setResponsibilities(true)}
          >
            Explore Responsibilities <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <InternshipProjects contributions={entry.responsibilities} />
      {image !== null && (
        <Lightbox
          items={internshipPhotos}
          index={image}
          onChange={setImage}
          onClose={() => setImage(null)}
        />
      )}
      {responsibilities && (
        <Modal
          title="System Analyst Intern — Responsibilities"
          onClose={() => setResponsibilities(false)}
        >
          <div className="case-study">
            <p className="eyebrow">PT GRAHABUANA CIKARANG / JABABEKA GROUP</p>
            <h2>From business needs to clear requirements.</h2>
            <ul>
              {entry.responsibilities.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <h3>Tools &amp; methods</h3>
            <div className="tags">
              {entry.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </article>
  )
}
