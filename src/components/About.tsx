import ProfilePhotos from "./ProfilePhotos"
import { useScrollReveal } from "../hooks/useScrollReveal"
export default function About() {
  const ref = useScrollReveal()
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="section-number">01 /</span>About Me
            </p>
          </div>
        </div>
        <div ref={ref} className="about-grid reveal">
          <figure className="portrait">
            <ProfilePhotos />
          </figure>
          <div className="about-copy">
            <p className="intro">
              I connect the dots between <span>what a business needs</span> and
              what people actually use.
            </p>
            <p>
              I’m an Information Technology graduate from Universitas
              Muhammadiyah Yogyakarta, with experience across system analysis,
              UI/UX design, and full-stack web development.
            </p>
            <p>
              From understanding a business process to designing an interface
              and building the application, I enjoy turning complex requirements
              into practical digital solutions.
            </p>
            <div className="highlights">
              <div>
                <span className="mono">QUALIFICATION</span>
                <strong>Certified System Analyst</strong>
                <span>BNSP · March 2026</span>
              </div>
              <div>
                <span className="mono">EDUCATION</span>
                <strong>Information Technology</strong>
                <span>Universitas Muhammadiyah Yogyakarta</span>
              </div>
            </div>
            <div className="approach">
              <span>Understand</span>
              <span>→</span>
              <span>Design</span>
              <span>→</span>
              <span>Build</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
