import GlobyProject from "./GlobyProject"
import ZendoProject from "./ZendoProject"
import type { JourneyEntry } from "../data/journey"
import "./WesclicExperience.css"

export default function WesclicExperience({
  entry,
  number,
}: {
  entry: JourneyEntry
  number: number
}) {
  return (
    <article className="wesclic-experience" aria-labelledby="wesclic-role">
      <header className="wesclic-experience__header">
        <p className="eyebrow wesclic-experience__marker">
          <span aria-hidden="true" />
          {String(number).padStart(2, "0")} / INTERNSHIP
        </p>
        <div className="wesclic-experience__heading">
          <div>
            <h3 id="wesclic-role">{entry.role}</h3>
            <p className="wesclic-experience__company">{entry.company}</p>
          </div>
          <p className="wesclic-experience__dates"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v5m8-5v5M4 11h16"/></svg>{entry.dates}</p>
        </div>
        <p className="wesclic-experience__overview">{entry.overview}</p>
        <div className="tags wesclic-experience__tools">
          {Array.from(new Set(["Figma", "UI/UX Design", ...entry.tools])).map(tool => <span key={tool}>{tool}</span>)}
        </div>

      </header>
      <div className="wesclic-experience__projects">
        <GlobyProject />
        <ZendoProject />
      </div>
    </article>
  )
}
