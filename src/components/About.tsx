import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import profilePhoto from '../imports/WhatsApp_Image_2026-08-11_at_13.56.22.jpeg'
import sertifBNSP from '../imports/CamScanner_11-08-2026_17.58-1.jpg'
import sertifCertiport from '../imports/certiport_page-0001.jpg'
import sertifPortek from '../imports/SertifPortek_page-0001.jpg'
import sertifWinnership from '../imports/Winnership_Certificate_Raudhatul_Jannah_page-0001.jpg'
import sertifMataf from '../imports/SertifPanitiaMataf.jpg'

const certs = [
  {
    title: 'BNSP — Analis Sistem',
    issuer: 'Indonesian Professional Certification Authority',
    year: '2026',
    image: sertifBNSP,
  },
  {
    title: 'HTML & CSS — ITS',
    issuer: 'Certiport / Pearson VUE',
    year: '2026',
    image: sertifCertiport,
  },
  {
    title: 'Winnership Batch #11',
    issuer: 'PT. Wesclic Indonesia Neotech',
    year: '2025',
    image: sertifWinnership,
  },
  {
    title: 'Panitia Kesekretariatan',
    issuer: 'Mataf Fakultas Teknik UMY',
    year: '2023',
    image: sertifMataf,
  },
  {
    title: 'Panitia Portek UMY',
    issuer: 'Pekan Olahraga Teknik 2023',
    year: '2023',
    image: sertifPortek,
  },
]

export default function About() {
  const labelRef = useScrollReveal()
  const photoRef = useScrollReveal()
  const textRef = useScrollReveal()
  const chainRef = useScrollReveal()
  const certsRef = useScrollReveal()
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section id="about" className="py-16 lg:py-24 bg-cream dark:bg-dark-bg border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section label */}
        <div ref={labelRef} className="reveal flex items-center gap-3 mb-10">
          <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
            About
          </span>
          <span className="flex-1 max-w-12 h-px bg-blush/40" />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-16 lg:gap-24 items-start">
          {/* Left: photo + headline */}
          <div>
            <div ref={photoRef} className="reveal-left">
              {/* Photo with editorial frame */}
              <div className="relative inline-block w-full max-w-xs">
                {/* Pink accent border offset */}
                <div
                  className="absolute -bottom-3 -right-3 w-full h-full border border-blush/40"
                  aria-hidden="true"
                />
                {/* Photo */}
                <div className="relative overflow-hidden bg-panel dark:bg-dark-card" style={{ aspectRatio: '4/4.2' }}>
                  <img
                    src={profilePhoto}
                    alt="Raudatul Jannah — UI/UX Designer & Full-Stack Web Developer"
                    className="w-full h-full object-cover object-[center_8%]"
                  />
                  {/* Subtle pink overlay on hover */}
                  <div className="absolute inset-0 bg-blush/0 hover:bg-blush/8 transition-colors duration-500" />
                </div>
              </div>

              {/* Name + title below photo */}
              <div className="mt-8">
                <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] text-charcoal dark:text-[#F5F0EB]">
                  A little about
                  <br />
                  <span className="italic text-blush">me.</span>
                </h2>
              </div>
            </div>
          </div>

          {/* Right: body text */}
          <div className="lg:pt-4">
            <div ref={textRef} className="reveal-right reveal-delay-2">
              <p className="text-lg text-charcoal/70 dark:text-[#F5F0EB]/65 leading-[1.8] mb-8">
                I&apos;m a fresh graduate in Information Technology from Universitas Muhammadiyah Yogyakarta, specializing in{' '}
                <span className="text-charcoal dark:text-[#F5F0EB] font-medium">UI/UX Design</span> and{' '}
                <span className="text-charcoal dark:text-[#F5F0EB] font-medium">Full-Stack Web Development</span>.
              </p>
              <p className="text-base text-charcoal/55 dark:text-[#F5F0EB]/50 leading-[1.8] mb-12">
                I enjoy owning the entire product process — from user research, user flows, and wireframing to high-fidelity UI design and prototyping. From there, I bring designs to life: building the frontend and backend, managing databases, integrating REST APIs, and handling deployment myself. I take a user-centered approach and like keeping my work tidy and well-documented, whether I&apos;m working solo or collaborating with a team.
              </p>
            </div>

            {/* Chain visual */}
            <div ref={chainRef} className="reveal reveal-delay-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone/70 mb-5" style={{ letterSpacing: '0.18em' }}>
                My approach
              </p>
              <div className="flex items-center flex-wrap gap-0">
                {['User Experience', 'Interface', 'Code', 'Product'].map((item, i) => (
                  <div key={item} className="flex items-center">
                    <span className="text-[13px] font-medium text-charcoal dark:text-[#F5F0EB] border-b border-blush/50 pb-0.5 hover:text-blush transition-colors cursor-default">
                      {item}
                    </span>
                    {i < 3 && (
                      <span className="mx-3 text-blush/60 text-sm">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education + Organization + Certs row */}
        <div className="mt-14 pt-10 border-t border-edge dark:border-dark-edge grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/60 mb-3" style={{ letterSpacing: '0.18em' }}>Education</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB]">Universitas Muhammadiyah Yogyakarta</p>
            <p className="text-sm text-stone/70">Teknologi Informasi</p>
            <p className="text-sm text-stone/50 mt-1">Sep 2022 – Jul 2026</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/60 mb-3" style={{ letterSpacing: '0.18em' }}>Organization</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB]">Himpunan Program Studi</p>
            <p className="text-sm text-stone/70">Divisi Kewirausahaan · 2023–2024</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB] mt-3">Mataf UMY 2023</p>
            <p className="text-sm text-stone/70">Divisi Kesekretariatan</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/60 mb-3" style={{ letterSpacing: '0.18em' }}>Certifications</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB]">BNSP Certification</p>
            <p className="text-sm text-stone/70">Software Analysis</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB] mt-3">International Certification</p>
            <p className="text-sm text-stone/70">HTML &amp; CSS</p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/60 mb-3" style={{ letterSpacing: '0.18em' }}>Languages</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB]">Bahasa Indonesia</p>
            <p className="text-sm text-stone/70">Native</p>
            <p className="text-sm font-medium text-charcoal dark:text-[#F5F0EB] mt-3">English</p>
            <p className="text-sm text-stone/70">TOEFL 498</p>
          </div>
        </div>
        {/* Certificates gallery */}
        <div ref={certsRef} className="reveal-scale mt-16">
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone/60 mb-6" style={{ letterSpacing: '0.18em' }}>Certificates</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {certs.map((cert, i) => (
              <button
                key={cert.title}
                onClick={() => setLightbox(cert.image)}
                className="group text-left focus:outline-none stagger-child cert-float"
                style={{
                  '--stagger-i': i,
                  '--float-delay': `${i * 0.6}s`,
                } as React.CSSProperties}
              >
                {/* Image preview */}
                <div className="overflow-hidden border border-edge dark:border-dark-edge group-hover:border-blush/60 transition-colors duration-300 bg-panel dark:bg-dark-card" style={{ aspectRatio: '3/4' }}>
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                {/* Label */}
                <div className="mt-2.5 px-0.5">
                  <p className="text-[11px] font-medium text-charcoal dark:text-[#F5F0EB] leading-snug truncate">{cert.title}</p>
                  <p className="text-[10px] text-stone/55 mt-0.5">{cert.year}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-stone/40 mt-4 italic">Tap any certificate to view full size</p>
        </div>
      </div>

      {/* Lightbox for JPG certificates */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 backdrop-blur-sm p-4"
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <img src={lightbox} alt="Certificate" className="w-full rounded-lg shadow-2xl" />
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-cream text-charcoal flex items-center justify-center text-sm hover:bg-blush hover:text-cream transition-colors shadow-lg"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
