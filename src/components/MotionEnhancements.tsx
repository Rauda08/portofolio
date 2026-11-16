import "./motion-energy.css"
import { useEffect } from "react"
import "./motion.css"
import "./motion-editorial.css"

/** Progressive animation: content stays readable when motion is disabled. */
export default function MotionEnhancements() {
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)")
    let stop: (() => void) | undefined
    const setup = () => {
      stop?.()
      if (query.matches) return
      const main = document.getElementById("main")
      if (!main) return
      const selector =
        ".section-heading, .skills-block-heading, .skills-list > li, .tools-grid > li, .project-title, .project-description, .gallery-item, .cert-card, .all-certificates > button, .analyst-intro, .internship-project, .wesclic-experience__header, .closing-label, .closing-contact h2, .closing-description, .closing-actions"
      const decorated = new Set<HTMLElement>()
      const reveal = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            if (entry.isIntersecting) {
              entry.target.classList.add("motion-seen")
              reveal.unobserve(entry.target)
            }
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
      )
      const observe = (scope: Element) => {
        const elements = [
          ...(scope.matches(selector) ? [scope] : []),
          ...scope.querySelectorAll(selector),
        ]
        elements.forEach((node) => {
          const element = node as HTMLElement
          if (decorated.has(element)) return
          decorated.add(element)
          const siblings = element.parentElement
            ? Array.from(element.parentElement.children)
            : []
          element.style.setProperty(
            "--motion-delay",
            `${Math.max(0, siblings.indexOf(element) % 5) * 65}ms`,
          )
          element.classList.add("motion-reveal")
          reveal.observe(element)
        })
      }
      observe(main)
      const mutations = new MutationObserver((records) => {
        for (const record of records)
          for (const node of record.addedNodes)
            if (node instanceof Element) observe(node)
      })
      mutations.observe(main, { childList: true, subtree: true })
      const visibility = new IntersectionObserver((entries) => {
        for (const entry of entries)
          entry.target.classList.toggle(
            "motion-on-screen",
            entry.isIntersecting,
          )
      })
      main
        .querySelectorAll("section")
        .forEach((section) => visibility.observe(section))
      const hero = document.querySelector<HTMLElement>(".hero")
      const fine = matchMedia("(hover: hover) and (pointer: fine)")
      let frame = 0
      const point = (event: PointerEvent) => {
        if (!hero || !fine.matches) return
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => {
          const bounds = hero.getBoundingClientRect()
          hero.style.setProperty(
            "--hero-x",
            `${((event.clientX - bounds.left) / bounds.width - 0.5) * 10}px`,
          )
          hero.style.setProperty(
            "--hero-y",
            `${((event.clientY - bounds.top) / bounds.height - 0.5) * 8}px`,
          )
        })
      }
      const reset = () => {
        cancelAnimationFrame(frame)
        hero?.style.setProperty("--hero-x", "0px")
        hero?.style.setProperty("--hero-y", "0px")
      }
      hero?.addEventListener("pointermove", point)
      hero?.addEventListener("pointerleave", reset)
      let spotlightFrame = 0
      let spotlight: HTMLElement | null = null
      const illuminate = (event: PointerEvent) => {
        if (!fine.matches) return
        const target = (event.target as Element).closest<HTMLElement>(".globy-project, .project-showcase")
        if (spotlight !== target) spotlight?.classList.remove("spotlight-active")
        spotlight = target
        cancelAnimationFrame(spotlightFrame)
        if (!target) return
        const { clientX, clientY } = event
        spotlightFrame = requestAnimationFrame(() => {
          const bounds = target.getBoundingClientRect()
          target.style.setProperty("--spot-x", `${clientX - bounds.left}px`)
          target.style.setProperty("--spot-y", `${clientY - bounds.top}px`)
          target.classList.add("spotlight-active")
        })
      }
      const clearSpotlight = () => {
        cancelAnimationFrame(spotlightFrame)
        spotlight?.classList.remove("spotlight-active")
        spotlight = null
      }
      main.addEventListener("pointermove", illuminate)
      main.addEventListener("pointerleave", clearSpotlight)
      stop = () => {
        main.removeEventListener("pointermove", illuminate)
        main.removeEventListener("pointerleave", clearSpotlight)
        clearSpotlight()
        reveal.disconnect()
        visibility.disconnect()
        mutations.disconnect()
        cancelAnimationFrame(frame)
        hero?.removeEventListener("pointermove", point)
        hero?.removeEventListener("pointerleave", reset)
        reset()
        decorated.forEach((element) => {
          element.classList.remove("motion-reveal", "motion-seen")
          element.style.removeProperty("--motion-delay")
        })
        main
          .querySelectorAll(".motion-on-screen")
          .forEach((element) => element.classList.remove("motion-on-screen"))
      }
    }
    setup()
    query.addEventListener("change", setup)
    return () => {
      query.removeEventListener("change", setup)
      stop?.()
    }
  }, [])
  return null
}
