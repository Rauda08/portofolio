import { useScrollReveal } from '../hooks/useScrollReveal'

export default function WhatIDo() {
  const headerRef = useScrollReveal()
  const bodyRef = useScrollReveal()
  const block1 = useScrollReveal()
  const block2 = useScrollReveal()
  const quoteRef = useScrollReveal()

  return (
    <section className="py-16 lg:py-24 bg-panel dark:bg-dark-card border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-16 lg:gap-24 items-start">

          {/* Left: label + heading */}
          <div ref={headerRef} className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
                Capabilities
              </span>
              <span className="w-12 h-px bg-blush/40" />
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] text-charcoal dark:text-[#F5F0EB]">
              What I do
            </h2>
          </div>

          {/* Right: narrative */}
          <div ref={bodyRef} className="reveal reveal-delay-2 lg:pt-2">
            <p className="text-lg text-charcoal/70 dark:text-[#F5F0EB]/65 leading-[1.85] mb-12">
              I turn ideas into working digital products — not just designing how something looks, but making sure it actually works.
            </p>

            <div className="space-y-10">
              <div ref={block1} className="reveal-left">
                <p className="text-[11px] uppercase tracking-[0.18em] text-blush mb-3" style={{ letterSpacing: '0.18em' }}>
                  Research &amp; Design
                </p>
                <p className="text-base text-charcoal/60 dark:text-[#F5F0EB]/55 leading-[1.8]">
                  I start by understanding the user&apos;s problem — mapping user flows, sketching wireframes, and refining them into polished interfaces in Figma.
                </p>
              </div>

              <div ref={block2} className="reveal-left reveal-delay-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-blush mb-3" style={{ letterSpacing: '0.18em' }}>
                  Build &amp; Ship
                </p>
                <p className="text-base text-charcoal/60 dark:text-[#F5F0EB]/55 leading-[1.8]">
                  Then I bring the design to life myself — writing the front-end, building the back-end logic, structuring the database, and deploying it so real users can actually use it.
                </p>
              </div>

              <p ref={quoteRef} className="reveal reveal-delay-4 text-base text-charcoal/50 dark:text-[#F5F0EB]/40 leading-[1.8] italic border-l-2 border-blush/30 pl-5">
                I like owning the whole process. It means fewer handoffs, faster iteration, and a final product that stays true to the original idea.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
