import { useState } from "react"
import WesclicCarousel from "./WesclicCarousel"
import Lightbox from "./Lightbox"
import { globyFigmaUrl, globyScreens } from "../data/globy"
export default function GlobyProject() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <article className="globy-project">
      <div className="wesclic-project-copy">
        <p className="eyebrow">01 / WEB UI/UX DESIGN</p>
        <h4>Globy</h4>
        <p className="wesclic-project-subtitle">Learning Management System</p>
        <p className="globy-description">UI/UX design for Globy, a learning management system. The design previews include the login experience and admin dashboard.</p>
      </div>
      <a className="button wesclic-project-link" href={globyFigmaUrl} target="_blank" rel="noopener noreferrer">
        View in Figma <span aria-hidden="true">↗</span>
      </a>
      <aside className="globy-highlights" aria-labelledby="globy-highlights-title">
        <h5 id="globy-highlights-title">Design Highlights</h5>
        <ul>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h5v16h-5M3 12h12m-4-4 4 4-4 4" /></svg>
            <div><h6>Sign-in interface</h6><p>Email and password fields with recovery access.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><path d="M3 21V14h7v7M14 21v-5m4 5v-8m3 8H3" /></svg>
            <div><h6>Admin dashboard</h6><p>Summary metrics, session trends, and coach occupancy.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2m-8 3h2" /></svg>
            <div><h6>Coaching calendar</h6><p>Time-based sessions organized by coach.</p></div>
          </li>
        </ul>
      </aside>
      <WesclicCarousel
        variant="dashboard"
        paused={selected !== null}
        items={globyScreens}
        label="Globy UI/UX project screenshots"
        onExpand={setSelected}
      />
      {selected !== null && (
        <Lightbox
          items={globyScreens}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </article>
  )
}
