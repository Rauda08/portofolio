import { useState } from "react"
import Modal from "./Modal"
import Lightbox from "./Lightbox"
import {
  internshipProjects,
  type InternshipProject,
} from "../data/internshipProjects"

export default function InternshipProjects() {
  const [selected, setSelected] = useState<InternshipProject | null>(null)
  const [imageIndex, setImageIndex] = useState<number | null>(null)
  const slides = internshipProjects.map((project) => ({
    src: project.image,
    alt: project.document + " — original BRD cover",
    caption: project.document,
  }))
  return (
    <div className="internship-projects">
      <div className="internship-projects-heading">
        <p className="eyebrow">SYSTEM ANALYSIS PROJECTS</p>
        <h4>From Business Needs to System Requirements.</h4>
        <span className="project-outcome">
          Project Outcome: Business Requirement Documentation (BRD)
        </span>
      </div>
      {internshipProjects.map((project, index) => (
        <article className="internship-project" key={project.id}>
          <button
            className="brd-photo"
            onClick={() => setImageIndex(index)}
            aria-label={`Perbesar foto ${project.document}`}
          >
            <img
              src={project.image}
              alt={`${project.document} — sampul dokumen asli yang disusun Raudatul Jannah`}
              loading="lazy"
            />
            <span className="sr-only">Preview dokumen</span>
          </button>
          <div className="internship-project-copy">
            <span className="brd-badge">BRD</span>
            <h4>
              {project.title}
              {project.id === "land-apps" && <span> (Land Apps)</span>}
            </h4>
            <p>{project.summary}</p>
            <div className="tags">
              <span>Business Requirements</span>
              <span>
                {project.id === "land-apps"
                  ? "Land Apps · Certification"
                  : "Warehouse Apps"}
              </span>
            </div>
            <button
              className="button secondary"
              onClick={() => setSelected(project)}
            >
              Explore project scope <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      ))}
      {imageIndex !== null && (
        <Lightbox
          items={slides}
          index={imageIndex}
          onChange={setImageIndex}
          onClose={() => setImageIndex(null)}
        />
      )}
      {selected && (
        <Modal title={selected.title} onClose={() => setSelected(null)}>
          <div className="case-study">
            <p className="eyebrow">
              SYSTEM ANALYST INTERNSHIP / JABABEKA GROUP
            </p>
            <h2>{selected.title}</h2>
            <p>{selected.document}</p>
            <div className="case-columns">
              <div>
                <h3>Overview</h3>
                <p>{selected.summary}</p>
              </div>
              <div>
                <h3>My contribution</h3>
                <p>
                  Prepared by Raudatul Jannah as part of the System Analyst
                  internship at PT Grahabuana Cikarang (Jababeka Group).
                </p>
              </div>
            </div>
            <h3>Documented scope</h3>
            <ul>
              {selected.scope.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="tags">
              <span>Business Requirement Document</span>
              <span>System Analysis</span>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
