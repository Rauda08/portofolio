import { useEffect, useRef, useState } from "react"
import { profilePhotos } from "../data/profilePhotos"
import "./ProfilePhotos.css"

export default function ProfilePhotos() {
  const [active, setActive] = useState(0)
  const [outgoing, setOutgoing] = useState<number | null>(null)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const [interacting, setInteracting] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches)
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    const page = () => setPageVisible(!document.hidden)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    if (root.current) observer.observe(root.current)
    media.addEventListener("change", update)
    document.addEventListener("visibilitychange", page)
    return () => { observer.disconnect(); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", page) }
  }, [])
  useEffect(() => {
    if (reduced || !visible || !pageVisible || interacting || outgoing !== null) return
    const timer = setTimeout(() => {
      setOutgoing(active)
      setActive((active + 1) % profilePhotos.length)
    }, 4400)
    return () => clearTimeout(timer)
  }, [active, reduced, visible, pageVisible, interacting, outgoing])
  useEffect(() => { if (reduced) setOutgoing(null) }, [reduced])
  const move = (delta: number) => {
    if (outgoing !== null) return
    if (!reduced) setOutgoing(active)
    setActive(value => (value + delta + profilePhotos.length) % profilePhotos.length)
  }
  return (
    <div ref={root} className="profile-photos polaroid-portraits" role="region" aria-roledescription="carousel" aria-label="Raudatul Jannah portraits" onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocusCapture={() => setInteracting(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setInteracting(false) }}>
      <div className="polaroid-stack">
        {profilePhotos.map((photo, index) => {
          const rank = (index - active + profilePhotos.length) % profilePhotos.length
          return <div key={photo.src} className={`polaroid-photo${rank === 0 ? " polaroid-photo--active" : ""}`} aria-hidden={rank !== 0}>
            <img src={photo.src} alt={photo.alt} loading="lazy" draggable={false} />
            <div className="polaroid-signature"><span className="polaroid-caption">THE PERSON BEHIND THE WORK</span><span>{String(index + 1).padStart(2, "0")}</span></div>
          </div>
        })}
        {outgoing !== null && (
          <div className="polaroid-photo polaroid-photo--leaving" aria-hidden="true" onAnimationEnd={() => setOutgoing(null)}>
            <img src={profilePhotos[outgoing].src} alt="" draggable={false} />
            <div className="polaroid-signature"><span className="polaroid-caption">THE PERSON BEHIND THE WORK</span><span>{String(outgoing + 1).padStart(2, "0")}</span></div>
          </div>
        )}
      </div>
      <div className="polaroid-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous portrait">&#8592;</button>
        <span aria-live={interacting || reduced ? "polite" : "off"}>{String(active + 1).padStart(2, "0")} / {String(profilePhotos.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next portrait">&#8594;</button>
      </div>
    </div>
  )
}
