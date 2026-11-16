import PreviewIcon from "./PreviewIcon"
﻿import { useEffect, useRef, useState } from "react"
import type { Slide } from "./Carousel"
import "./WesclicCarousel.css"
interface Props {
  items: Slide[]
  variant: "mobile" | "dashboard"
  label: string
  paused: boolean
  onExpand: (index: number) => void
}
export default function WesclicCarousel({
  items,
  variant,
  label,
  paused,
  onExpand,
}: Props) {
  const initial = 0
  const [position, setPosition] = useState(items.length + initial)
  const [animate, setAnimate] = useState(true)
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [small, setSmall] = useState(
    () => matchMedia("(max-width: 760px)").matches,
  )
  const root = useRef<HTMLDivElement>(null)
  const touchStart = useRef<number | null>(null)
  const count = variant === "mobile" && !small ? Math.min(3, items.length) : 1
  const active = ((position % items.length) + items.length) % items.length
  const running =
    !focused &&
    !paused &&
    visible &&
    pageVisible &&
    !reduced &&
    items.length > count
  const duration = variant === "mobile" ? 4500 : 5500
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const width = matchMedia("(max-width: 760px)")
    const updateMotion = () => setReduced(motion.matches)
    const updateWidth = () => setSmall(width.matches)
    const updatePage = () => setPageVisible(!document.hidden)
    motion.addEventListener("change", updateMotion)
    width.addEventListener("change", updateWidth)
    document.addEventListener("visibilitychange", updatePage)
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    )
    if (root.current) observer.observe(root.current)
    return () => {
      motion.removeEventListener("change", updateMotion)
      width.removeEventListener("change", updateWidth)
      document.removeEventListener("visibilitychange", updatePage)
      observer.disconnect()
    }
  }, [])
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => setPosition((value) => value + 1), duration)
    return () => clearTimeout(timer)
  }, [running, position, duration])
  useEffect(() => {
    if (animate) return
    let second = 0
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setAnimate(true))
    })
    return () => {
      cancelAnimationFrame(first)
      cancelAnimationFrame(second)
    }
  }, [animate])
  const normalize = () => {
    if (position < items.length || position >= items.length * 2) {
      setAnimate(false)
      setPosition(active + items.length)
    }
  }
  useEffect(() => {
    if (reduced) normalize()
  }, [position, reduced])
  const move = (delta: number) => {
    setPosition((value) => value + delta)
  }
  const select = (index: number) => {
    setPosition(items.length + index)
  }
  return (
    <div
      ref={root}
      className={`wesclic-carousel wesclic-carousel--${variant}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerDownCapture={() => setFocused(false)}
      onFocusCapture={(event) => {
        setFocused(event.target.matches(":focus-visible"))
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false)
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          move(-1)
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          move(1)
        }
      }}
    >
      <div
        className="wesclic-carousel__viewport"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          if (touchStart.current !== null) {
            const delta = touchStart.current - event.changedTouches[0].clientX
            if (Math.abs(delta) > 45) move(delta > 0 ? 1 : -1)
          }
          touchStart.current = null
        }}
        onTouchCancel={() => {
          touchStart.current = null
        }}
      >
        <div
          className="wesclic-carousel__track"
          style={{
            transform: `translateX(-${(position * 100) / count}%)`,
            transition: animate && !reduced ? undefined : "none",
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "transform"
            )
              normalize()
          }}
        >
          {[...items, ...items, ...items].map((item, index) => (
            <div
              className="wesclic-carousel__slide"
              style={{ flexBasis: `${100 / count}%` }}
              key={`${index}-${item.src}`}
              inert={index < position || index >= position + count}
              aria-hidden={index < position || index >= position + count}
            >
              <button
                onClick={() => {
                  onExpand(index % items.length)
                }}
                aria-label={`View fullscreen: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  draggable={false}
                />
                <span aria-hidden="true"><PreviewIcon /></span>
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="wesclic-carousel__controls">
        <p aria-live={running ? "off" : "polite"}>
          <span>
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          {items[active].caption}
        </p>
        <div>
          <button onClick={() => move(-1)} aria-label={`Previous ${label}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
          </button>
          <button onClick={() => move(1)} aria-label={`Next ${label}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m10 6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      {(
        <div
          className="wesclic-carousel__thumbnails"
          aria-label={`${label} navigation`}
        >
          {items.map((item, index) => (
            <button
              key={item.src}
              onClick={() => select(index)}
              aria-label={`Show ${item.caption}`}
              aria-current={active === index ? "true" : undefined}
            >
              <img src={item.src} alt="" loading="lazy" />
              <span>{index + 1}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
