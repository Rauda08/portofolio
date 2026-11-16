import "./Organizations.css"
import { useScrollReveal } from "../hooks/useScrollReveal"
import { useState } from "react"
import Carousel from "./Carousel"
import Lightbox from "./Lightbox"
import {
  organizations,
  type OrganizationExperience,
} from "../data/organizations"
function OrganizationRow({
  entry,
  index,
}: {
  entry: OrganizationExperience
  index: number
}) {
  const reveal = useScrollReveal<HTMLElement>()
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <article
      ref={reveal}
      className={`organization-row organization-editorial organization-editorial--${entry.id}`}
      aria-labelledby={`organization-${entry.id}`}
    >
      <div className="organization-copy">
        <p className="eyebrow">
          0{index + 1} / {entry.period}
        </p>
        <h3 id={`organization-${entry.id}`}>{entry.title}</h3>
        <p className="organization-role">{entry.role}</p>
        <p className="organization-institution">{entry.organization}</p>
        <p className="organization-description">{entry.description}</p>
      </div>
      <div className="organization-frame">
        <div className="organization-frame__label">
          <span>FIELD NOTES / 0{index + 1}</span>
          <span>{entry.photos.length} PHOTOGRAPHS</span>
        </div>
        <Carousel
          editorial
          interval={3000}
          autoPlay
          paused={selected !== null}
          items={entry.photos}
          label={`${entry.title} activity photos`}
          onExpand={setSelected}
        />
      </div>
      {selected !== null && (
        <Lightbox
          items={entry.photos}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </article>
  )
}
export default function Organizations() {
  return (
    <section className="section organization-section" id="organizations">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ORGANIZATION &amp; CAMPUS INVOLVEMENT</p>
            <h2>Growing through community.</h2>
          </div>
          <p>
            Working with others, supporting shared goals, and contributing
            beyond the classroom.
          </p>
        </div>
        {organizations.map((entry, index) => (
          <OrganizationRow key={entry.id} entry={entry} index={index} />
        ))}
      </div>
    </section>
  )
}
