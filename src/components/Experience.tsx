import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import zendo1 from '../imports/image-24.png'
import zendo2 from '../imports/image-25.png'
import zendo3 from '../imports/image-26.png'
import zendo4 from '../imports/image-27.png'
import zendo5 from '../imports/image-28.png'
import zendo6 from '../imports/image-29.png'
import zendo7 from '../imports/image-30.png'

const zendoScreens = [
  { src: zendo1, label: 'Dashboard' },
  { src: zendo2, label: 'Menu Opsi' },
  { src: zendo3, label: 'Hapus Pesanan' },
  { src: zendo4, label: 'Beranda' },
  { src: zendo5, label: 'Salin Form' },
  { src: zendo6, label: 'Filter Kalender' },
  { src: zendo7, label: 'Rincian Pesanan' },
]

const contributions = [
  'UI Design',
  'UX Design',
  'User Flow',
  'Wireframing',
  'High-Fidelity Design',
  'Prototyping',
  'Customer Interface',
  'Driver Interface',
]

export default function Experience() {
  const headerRef = useScrollReveal()
  const cardRef = useScrollReveal()
  const [active, setActive] = useState(0)

  const prev = () => setActive(i => (i - 1 + zendoScreens.length) % zendoScreens.length)
  const next = () => setActive(i => (i + 1) % zendoScreens.length)

  return (
    <section id="experience" className="py-16 lg:py-24 bg-panel dark:bg-dark-card border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="reveal flex items-center gap-3 mb-10">
          <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
            Experience
          </span>
          <span className="w-12 h-px bg-blush/40" />
        </div>

        {/* Experience entry */}
        <div ref={cardRef} className="reveal">
          <div className="grid lg:grid-cols-[240px_1fr] gap-10 lg:gap-20">

            {/* Left: meta + phone slider */}
            <div className="flex flex-col gap-8">
              {/* Meta */}
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-stone/55 mb-1">Apr 2025 – Jul 2025</div>
                <div className="w-px h-12 bg-blush/30 ml-0.5 mb-2 hidden lg:block" />
                <div className="text-[11px] uppercase tracking-[0.18em] text-blush" style={{ letterSpacing: '0.15em' }}>
                  WINNERSHIP Batch 11
                </div>
              </div>

              {/* iPhone slider */}
              <div className="flex flex-col items-center gap-4">
                {/* Phone frame */}
                <div className="relative w-full max-w-[160px]">
                  <div
                    className="relative rounded-[12%/6%] overflow-hidden border-[3px] border-[#2a2a2a] shadow-2xl bg-black"
                    style={{ aspectRatio: '390/844' }}
                  >
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[28%] h-[3.5%] bg-[#2a2a2a] rounded-b-full z-10" />
                    {zendoScreens.map((screen, i) => (
                      <img
                        key={i}
                        src={screen.src}
                        alt={screen.label}
                        className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-400 ${active === i ? 'opacity-100' : 'opacity-0'}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Label */}
                <p className="text-[10px] uppercase tracking-widest text-stone/50" style={{ letterSpacing: '0.15em' }}>
                  {zendoScreens[active].label}
                </p>

                {/* Arrow controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={prev}
                    aria-label="Previous screen"
                    className="w-8 h-8 flex items-center justify-center border border-edge dark:border-dark-edge text-stone/50 hover:border-blush hover:text-blush transition-all duration-200"
                  >
                    ←
                  </button>
                  {/* Dots */}
                  <div className="flex gap-1.5">
                    {zendoScreens.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActive(i)}
                        aria-label={`Go to screen ${i + 1}`}
                        className={`rounded-full transition-all duration-200 ${active === i ? 'w-3 h-1.5 bg-blush' : 'w-1.5 h-1.5 bg-edge dark:bg-dark-edge hover:bg-blush/50'}`}
                      />
                    ))}
                  </div>
                  <button
                    onClick={next}
                    aria-label="Next screen"
                    className="w-8 h-8 flex items-center justify-center border border-edge dark:border-dark-edge text-stone/50 hover:border-blush hover:text-blush transition-all duration-200"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            {/* Right: content */}
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-3xl text-charcoal dark:text-[#F5F0EB] mb-1">
                    UI/UX Designer
                  </h3>
                  <p className="text-base text-stone/70">PT. Wesclic Indonesia Neotech</p>
                </div>
                <span className="text-[11px] uppercase tracking-[0.15em] text-stone/50 border border-edge dark:border-dark-edge px-3 py-1.5 flex-shrink-0">
                  Internship
                </span>
              </div>

              <ul className="space-y-2.5 mb-5 max-w-xl">
                {[
                  'Designed user interfaces for digital products, including Admin and Mentee interfaces.',
                  'Created user flows and wireframes to define product structure and user journeys.',
                  'Developed high-fidelity UI designs and interactive prototypes.',
                  'Applied user-centered design principles throughout the design process.',
                  'Collaborated with the development/product team during the design process.',
                ].map((point, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm text-charcoal/60 dark:text-[#F5F0EB]/55 leading-relaxed stagger-child"
                    style={{ '--stagger-i': i } as React.CSSProperties}
                  >
                    <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-blush/50 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <p className="text-[11px] text-stone/50 mb-8 max-w-xl">
                <span className="uppercase tracking-[0.15em]">Tools used:</span>{' '}
                Figma, User Flow, Wireframing, Prototyping
              </p>

              {/* Project highlight */}
              <div className="border border-edge dark:border-dark-edge p-6 lg:p-8 bg-cream dark:bg-dark-bg">
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-2 h-2 rounded-full bg-blush" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-stone/55">Project</span>
                </div>
                <h4 className="font-display text-xl text-charcoal dark:text-[#F5F0EB] mb-5">
                  Zendo — On-Demand Service App
                </h4>
                <div className="flex flex-wrap gap-2">
                  {contributions.map(c => (
                    <span
                      key={c}
                      className="text-[12px] text-charcoal/60 dark:text-[#F5F0EB]/55 border border-blush/25 px-3 py-1 hover:border-blush hover:text-blush transition-all duration-200"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
