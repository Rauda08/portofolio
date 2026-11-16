import { portfolioSkills, portfolioTools } from "../data/skills"
import { useState } from "react"
import { useScrollReveal } from "../hooks/useScrollReveal"
import "./Skills.css"
function SkillIcon({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {index < 2 ? (
        <>
          <path d="M4 20h16M6 16v-5m6 5V7m6 9V4M4 6l5-3 5 2 6-3" />
        </>
      ) : index === 2 ? (
        <>
          <path d="M20 8a8 8 0 1 0 0 8M20 3v5h-5" />
          <path d="m9 12 2 2 4-4" />
        </>
      ) : index < 5 ? (
        <>
          <path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6" />
        </>
      ) : index < 8 || index === 9 ? (
        <>
          <rect x="8" y="2" width="8" height="5" rx="1" />
          <path d="M12 7v5M5 12h14M5 12v4m14-4v4" />
          <rect x="2" y="16" width="6" height="5" rx="1" />
          <rect x="16" y="16" width="6" height="5" rx="1" />
        </>
      ) : index < 12 ? (
        <>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M9 9v11m4-7h5m-5 3h3" />
        </>
      ) : index === 14 ? (
        <>
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0" />
        </>
      ) : (
        <>
          <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20" />
        </>
      )}
    </svg>
  )
}
export default function Skills() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const ref = useScrollReveal<HTMLElement>()
  return (
    <section
      id="skills-tools"
      className="section skills-section"
      ref={ref}
      aria-labelledby="skills-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">CAPABILITIES &amp; TOOLKIT</p>
            <h2 id="skills-title">The skills behind the work.</h2>
          </div>
          <p>
            From business analysis and system documentation to interface design
            and web development.
          </p>
        </div>
        <div className="skills-block">
          <div className="skills-block-heading">
            <span className="mono">01 /</span>
            <h3>Skills</h3>
            <span className="skills-count">
              {portfolioSkills.length} capabilities
            </span>
          </div>
          <ul className="skills-list">
            {portfolioSkills.map((skill, index) => (
              <li key={skill}>
                <span className="skill-icon">
                  <SkillIcon index={index} />
                </span>
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="skills-block tools-block">
          <div className="skills-block-heading">
            <span className="mono">02 /</span>
            <h3>Tools &amp; Technologies</h3>
            <span className="skills-count">{portfolioTools.length} tools</span>
          </div>
          <ul className="tools-grid">
            {portfolioTools.map((tool) => (
              <li key={tool.name}>
                <button className="tool-card" type="button" aria-pressed={selectedTool === tool.name} onClick={() => setSelectedTool(value => value === tool.name ? null : tool.name)}>
                <span className="tool-logo">
                  <img
                    src={`/images/tools/${tool.logo}.svg`}
                    alt=""
                    width="36"
                    height="36"
                    loading="lazy"
                  />
                </span>
                <span>{tool.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
