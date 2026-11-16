import { useState } from "react"
import WesclicCarousel from "./WesclicCarousel"
import Lightbox from "./Lightbox"
import { zendoProject, zendoScreens } from "../data/zendo"
export default function ZendoProject() {
  const [selected, setSelected] = useState<number | null>(null)
  return (
    <article className="globy-project zendo-project">
      <div className="wesclic-project-copy">
        <p className="eyebrow">02 / MOBILE UI/UX DESIGN</p>
        <h4>{zendoProject.title}</h4>
        <p className="wesclic-project-subtitle">On-Demand Mobile Service Platform</p>
        <p className="globy-description">Contributed to the UI/UX design of Zendo's mobile application, focusing on creating intuitive interfaces and improving the overall user experience.</p>
      </div>
      <a className="button wesclic-project-link" href={zendoProject.website} target="_blank" rel="noopener noreferrer">
        Visit Website <span aria-hidden="true">↗</span>
      </a>
      <aside className="zendo-highlights" aria-labelledby="zendo-highlights-title">
        <h5 id="zendo-highlights-title">Design Highlights</h5>
        <ul>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 16v-3m5 3v-5m5 5v-2" /></svg>
            <div><h6>Driver Dashboard</h6><p>Earnings, order information, and activity summaries.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6m-6 4h6m-6 4h3" /></svg>
            <div><h6>Order Management</h6><p>Order details, action menus, and confirmation dialogs.</p></div>
          </li>
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2m-8 3h2" /></svg>
            <div><h6>Calendar &amp; Filtering</h6><p>Date ranges and quick filters for activity records.</p></div>
          </li>
        </ul>
      </aside>
      <WesclicCarousel
        variant="mobile"
        paused={selected !== null}
        items={zendoScreens}
        label="Zendo mobile UI/UX screenshots"
        onExpand={setSelected}
      />
      {selected !== null && (
        <Lightbox
          items={zendoScreens}
          index={selected}
          onChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </article>
  )
}
