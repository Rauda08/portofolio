import { useState } from "react"
import SectionHeading from "./SectionHeading"
import Carousel from "./Carousel"
import Lightbox from "./Lightbox"
import Modal from "./Modal"
import { projects, type Project } from "../data/projects"
function ProjectShowcase({ project }: { project: Project }) {
  const [image, setImage] = useState<number | null>(null)
  const [details, setDetails] = useState(false)
  return (
    <article className="project-showcase">
      <div className="project-title">
        <span className="project-number">{project.id}</span>
        <div>
          <p className="eyebrow">{project.category}</p>
          <h3>{project.title}</h3>
        </div>
      </div>
      <div className="project-grid">
        <div className="project-preview">
          <div className="browser-bar">
            <span />
            <span />
            <span />
            <p>{project.title} / PRODUCT PREVIEW</p>
          </div>
          <Carousel
            paused={image !== null || details}
            items={project.screens}
            label={project.title}
            onExpand={setImage}
          />
        </div>
        <div className="project-description">
          <p>{project.description}</p>
          <p className="project-role">{project.role}</p>
          <div className="tags">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <ul className="feature-list">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className="actions">
            {project.liveUrl && (
              <a
                className="button primary"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Website ↗
              </a>
            )}
            <button
              className="button secondary"
              onClick={() => setDetails(true)}
            >
              Explore case study →
            </button>
          </div>
        </div>
      </div>
      {image !== null && (
        <Lightbox
          items={project.screens}
          index={image}
          onChange={setImage}
          onClose={() => setImage(null)}
        />
      )}{" "}
      {details && (
        <Modal title={project.title} onClose={() => setDetails(false)}>
          <div className="case-study">
            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>{project.title}</h2>
            <p>{project.role}</p>
            <div className="case-columns">
              <div>
                <h3>The context</h3>
                <p>{project.context}</p>
              </div>
              <div>
                <h3>The approach</h3>
                <p>{project.approach}</p>
              </div>
            </div>
            <h3>Scope &amp; features</h3>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="tags">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
            <Carousel
              items={project.screens}
              label={`${project.title} case study`}
            />
          </div>
        </Modal>
      )}
    </article>
  )
}
export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          number="04"
          label="Selected work"
          title="From requirements to reality."
        >
          A closer look at the systems and interfaces I’ve designed and built.
        </SectionHeading>
        {projects.map((project) => (
          <ProjectShowcase key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
