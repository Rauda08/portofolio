import PreviewIcon from "./PreviewIcon"
﻿import { useEffect, useRef, useState } from "react"
export interface Slide {
  src: string
  alt: string
  caption: string
}
interface CarouselProps {
  items: Slide[]
  label: string
  onExpand?: (index: number) => void
  autoPlay?: boolean
  paused?: boolean
  editorial?: boolean
  interval?: number
}
export default function Carousel({
  items,
  label,
  onExpand,
  autoPlay = true,
  paused = false,
  editorial = false,
  interval = 3000,
}: CarouselProps) {
  const [index, setIndex] = useState(1)
  const [animate, setAnimate] = useState(true)
  const moving = useRef(false)
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [playing, setPlaying] = useState(
    () =>
      autoPlay &&
      (editorial || !window.matchMedia("(prefers-reduced-motion: reduce)").matches),
  )

  const [visible, setVisible] = useState(false)
  const [pageVisible, setPageVisible] = useState(!document.hidden)
  const root = useRef<HTMLDivElement>(null)
  const start = useRef<number | null>(null)
  const active = items.length
    ? (((index - 1) % items.length) + items.length) % items.length
    : 0
  const slides =
    items.length > 1 ? [items[items.length - 1], ...items, items[0]] : items
  const position = items.length > 1 ? index : 0
  const normalize = () => {
    moving.current = false
    if (items.length > 1 && (index < 1 || index > items.length)) {
      setAnimate(false)
      setIndex(active + 1)
    }
  }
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
  useEffect(() => {
    const timer = setTimeout(normalize, reduced ? 0 : 800)
    return () => clearTimeout(timer)
  }, [index, items.length, reduced])
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const change = () => {
      setReduced(query.matches)
      if (query.matches && !editorial) setPlaying(false)
    }
    const page = () => setPageVisible(!document.hidden)
    query.addEventListener("change", change)
    document.addEventListener("visibilitychange", page)
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    )
    if (root.current) observer.observe(root.current)
    return () => {
      query.removeEventListener("change", change)
      document.removeEventListener("visibilitychange", page)
      observer.disconnect()
    }
  }, [editorial])
  const rotating =
    playing &&
    !paused &&
    visible &&
    pageVisible &&
    items.length > 1
  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => {
      if (!moving.current) {
        moving.current = true
        setIndex((value) => value + 1)
      }
    }, interval)
    return () => window.clearInterval(timer)
  }, [rotating, items.length, index, interval])
  const move = (delta: number) => {
    if (moving.current || !animate || items.length < 2) return
    moving.current = true
    setIndex((value) => value + delta)
  }
  if (!items.length) return null
  return (
    <div
      ref={root}
      className={`carousel${editorial ? " organization-carousel" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onFocusCapture={(event) => {
        if (editorial) return
        if (event.target.matches(":focus-visible")) setPlaying(false)
      }}
      onBlurCapture={(event) => {
        if (editorial) return
        if (!event.currentTarget.contains(event.relatedTarget))
          setPlaying(
            autoPlay &&
              !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          )
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault()
          move(1)
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          move(-1)
        }
      }}
    >
      <div
        className="slide-image"
        onTouchStart={(event) => {
          start.current = event.touches[0].clientX
        }}
        onTouchEnd={(event) => {
          if (start.current !== null) {
            const diff = start.current - event.changedTouches[0].clientX
            if (Math.abs(diff) > 45) move(diff > 0 ? 1 : -1)
          }
          start.current = null
        }}
      >
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${position * 100}%)`,
            transition: !animate || reduced ? "none" : undefined,
          }}
          onTransitionEnd={(event) => {
            if (
              event.target === event.currentTarget &&
              event.propertyName === "transform"
            )
              normalize()
          }}
        >
          {slides.map((item, slideIndex) => (
            <div
              className="carousel-slide"
              key={`${item.src}-${slideIndex}`}
              inert={slideIndex !== position}
              aria-hidden={slideIndex !== position}
            >
              {onExpand ? (
                <button
                  className="expand-image"
                  onClick={() => {
                    onExpand(
                      items.length > 1
                        ? (slideIndex - 1 + items.length) % items.length
                        : 0,
                    )
                  }}
                  aria-label={`Enlarge ${item.caption}`}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <span className="expand-icon" aria-hidden="true">
                    <PreviewIcon />
                  </span>
                </button>
              ) : (
                <img src={item.src} alt={item.alt} loading="lazy" />
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="carousel-controls">
        <p aria-live={rotating ? "off" : "polite"}>
          <span className="mono">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
          <span>{items[active].caption}</span>
        </p>
        <div>
          <button
            className="icon-button"
            onClick={() => move(-1)}
            aria-label={`Previous image in ${label}`}
          >
            ←
          </button>
          <button
            className="icon-button"
            onClick={() => move(1)}
            aria-label={`Next image in ${label}`}
          >
            →
          </button>
        </div>
      </div>
      {editorial && (
        <div
          className="organization-thumbnails"
          aria-label={`${label} thumbnails`}
        >
          {items.map((item, thumbIndex) => (
            <button
              key={item.src}
              aria-label={`Show ${item.caption}`}
              aria-current={active === thumbIndex ? "true" : undefined}
              onClick={() => {
                if (moving.current || !animate) return
                if (thumbIndex === active) return
                moving.current = true
                setIndex(thumbIndex + 1)
              }}
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
