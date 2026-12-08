import { useState } from "react"
import Carousel from "./Carousel"
import Lightbox from "./Lightbox"
import InternshipProjects from "./InternshipProjects"
import { internshipPhotos } from "../data/internshipPhotos"
import type { JourneyEntry } from "../data/journey"
function DetailIcon({ type }: { type: "company" | "calendar" }) {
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
      ) : (
        <>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 2v6m10-6v6M3 11h18M7 15h2m3 0h2m3 0h1M7 18h2m3 0h2" />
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
  return (
    <article className="analyst-experience">
      <span className="timeline-dot" />
      <p className="eyebrow mb-4">01 / INTERNSHIP</p>
      <div className="analyst-top">
        <div className="analyst-intro">
          <p className="eyebrow">PROFESSIONAL JOURNEY</p>
          <h3>{entry.role}</h3>
          <p className="analyst-info">
            <DetailIcon type="company" />
            {entry.company}
          </p>
          {entry.overview && <p className="analyst-overview">{entry.overview}</p>}
          <div className="analyst-skills">
            <span>Business Analysis</span>
            <span>Requirement Documentation</span>
            <span>Figma Mockups</span>
          </div>
        </div>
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
        </div>
        <aside className="analyst-date">
          <p className="wesclic-experience__dates">
            <DetailIcon type="calendar" />
            {entry.dates}
          </p>
          <span className="current-tag">CURRENT ROLE</span>
        </aside>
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
    </article>
  )
}
