import PreviewIcon from "./PreviewIcon"
﻿import cv from "../imports/Raudatul_Jannah_CV.pdf"
import "./Hero.css"

export default function Hero() {
  return (
    <section
      id="home"
      className="hero hero--cutout"
      aria-labelledby="hero-name"
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-enter">
            <span className="status-dot" />A considered approach to digital.
          </p>
          <h1 id="hero-name" className="hero-enter">
            Raudatul
            <br />
            <span>Jannah</span>
            <span className="name-dot">.</span>
          </h1>
          <p className="hero-role hero-enter">
            System Analyst &amp;
            <br />
            Full-Stack Web Developer
          </p>
          <p className="hero-description hero-enter">
            Turning business requirements into functional, user-centered digital
            solutions.
          </p>
          <div className="actions hero-enter">
            <a className="button primary" href="#projects">
              Explore My Work <span aria-hidden="true">→</span>
            </a>
            <a className="button secondary" href={cv} target="_blank" rel="noopener noreferrer">
              View CV <PreviewIcon />
            </a>
          </div>
          <p className="hero-disciplines hero-enter">
            System Analysis <span>/</span> UI/UX <span>/</span> Development
          </p>
        </div>
        <div className="cutout-composition">
          <div className="cutout-backdrop" aria-hidden="true" />
          <div
            className="cutout-orbit cutout-orbit--outer"
            aria-hidden="true"
          />
          <div
            className="cutout-orbit cutout-orbit--inner"
            aria-hidden="true"
          />
          <span className="cutout-orbit-point" aria-hidden="true" />
          <span className="cutout-edition" aria-hidden="true">
            BUSINESS × DESIGN × TECHNOLOGY
          </span>
          <div className="cutout-person">
            <img
              src="/images/hero/fotosaya5-cutout.png"
              alt="Raudatul Jannah"
              width="1248"
              height="1263"
              fetchPriority="high"
            />
          </div>
          <div className="cutout-orbit-front" aria-hidden="true">
            <div className="cutout-orbit cutout-orbit--outer" />
            <div className="cutout-orbit cutout-orbit--inner" />
          </div>
          <div className="cutout-orbit-front" aria-hidden="true">
            <div className="cutout-orbit cutout-orbit--outer" />
            <div className="cutout-orbit cutout-orbit--inner" />
          </div>
          <div className="cutout-mini cutout-mini--analysis">
            <span className="cutout-card-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="8" y="2" width="8" height="5" rx="1" />
                <path d="M12 7v5M5 12h14M5 12v4m14-4v4" />
                <rect x="2" y="16" width="6" height="5" rx="1" />
                <rect x="16" y="16" width="6" height="5" rx="1" />
              </svg>
            </span>
            <div>
              <p>System Analysis</p>
              <span>From needs to requirements</span>
            </div>
          </div>
          <div className="cutout-mini cutout-mini--design">
            <div className="cutout-wireframe" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <p>Designed around people.</p>
            <span>User flows · Interfaces · Code</span>
          </div>
          <div className="cutout-statement">
            <p className="cutout-statement-label">
              <span aria-hidden="true" />
              THE WAY I THINK
            </p>
            <h2>Clarity before code.</h2>
            <p>
              Understanding business needs.
              <br />
              Defining what matters.
            </p>
            <div className="cutout-statement-foot">
              <span>ANALYZE → DESIGN → DEVELOP</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee__track">
          {[0, 1].map((copy) => (
            <div className="hero-marquee__group" key={copy}>
              {[
                "SYSTEM ANALYSIS",
                "UI/UX DESIGN",
                "FULL-STACK DEVELOPMENT",
                "BUSINESS TO DIGITAL",
              ].map((label) => (
                <span key={label}>
                  {label}
                  <i>✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="container hero-bottom">
        <span>THOUGHTFULLY DESIGNED. PURPOSEFULLY BUILT.</span>
        <a href="#about">Scroll to discover ↓</a>
        <span>SELECTED WORK / 2026</span>
      </div>
    </section>
  )
}
