import { useEffect, useRef, useState } from "react"
import "./SystemAnalysisWorkflow.css"

const stages = [
  { title: "Business Needs", description: "Understand stakeholder goals, current challenges, and the outcomes the business needs.", icon: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v3m10 7h-3" /></> },
  { title: "Requirements", description: "Turn those needs into clear, prioritized requirements and agreed acceptance criteria.", icon: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="m8 9 1 1 2-2m2 1h3m-8 6 1 1 2-2m2 1h3" /></> },
  { title: "System Blueprint", description: "Map processes, data, and system relationships into a practical blueprint for implementation.", icon: <><rect x="8" y="3" width="8" height="5" rx="1" /><path d="M12 8v5M5 16v-3h14v3" /><rect x="2" y="16" width="6" height="5" rx="1" /><rect x="16" y="16" width="6" height="5" rx="1" /></> },
]

export default function SystemAnalysisWorkflow() {
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let frame = 0
    const update = () => {
      frame = 0
      if (!root.current) return
      const bounds = root.current.getBoundingClientRect()
      const progress = motion.matches ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.95 - bounds.top) / (innerHeight * 0.4)))
      root.current.style.setProperty("--workflow-progress", String(progress))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    motion.addEventListener("change", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      motion.removeEventListener("change", schedule)
    }
  }, [])

  return (
    <div className="analysis-workflow" ref={root}>
      <ol className="analysis-workflow__stages" aria-label="System analysis process">
        {stages.map((stage, index) => (
          <li key={stage.title}>
            <button type="button" className="analysis-workflow__stage" aria-pressed={active === index} aria-controls="analysis-workflow-description" onClick={() => setActive(index)} onFocus={() => setActive(index)}>
              <span className="analysis-workflow__icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{stage.icon}</svg></span>
              <span className="analysis-workflow__number">0{index + 1}</span>
              <span className="analysis-workflow__title">{stage.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div id="analysis-workflow-description" className="analysis-workflow__description" aria-live="polite" aria-atomic="true">
        <strong>{stages[active].title}</strong>
        <p>{stages[active].description}</p>
      </div>
    </div>
  )
}
