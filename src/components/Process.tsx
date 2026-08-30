import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    num: '01',
    title: 'Understand',
    desc: 'Define user needs, research the problem space, identify pain points, and set clear goals.',
  },
  {
    num: '02',
    title: 'Design',
    desc: 'Create user flows, wireframes, high-fidelity UI, and interactive prototypes in Figma.',
  },
  {
    num: '03',
    title: 'Build',
    desc: 'Translate designs into pixel-perfect, responsive front-end code using React and modern CSS.',
  },
  {
    num: '04',
    title: 'Develop',
    desc: 'Build backend logic, REST APIs, database schemas, and authentication with Laravel and MySQL.',
  },
  {
    num: '05',
    title: 'Launch',
    desc: 'Test, optimize, and deploy the product. Ensure it works end-to-end in a real environment.',
  },
]

export default function Process() {
  const headerRef = useScrollReveal()
  const quoteRef = useScrollReveal()

  return (
    <section className="py-16 lg:py-24 bg-cream dark:bg-dark-bg border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="reveal mb-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
              Process
            </span>
            <span className="w-12 h-px bg-blush/40" />
          </div>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] text-charcoal dark:text-[#F5F0EB]">
            From idea to
            <br />
            <span className="italic text-blush">real product.</span>
          </h2>
        </div>

        {/* Steps — horizontal timeline on lg, vertical on mobile */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-[2.4rem] left-0 right-0 h-px bg-edge dark:bg-dark-edge"
            aria-hidden="true"
          />

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <StepCard key={step.num} step={step} delay={i * 100} />
            ))}
          </div>
        </div>

        {/* Bottom quote */}
        <div ref={quoteRef} className="reveal mt-20 pt-10 border-t border-edge dark:border-dark-edge">
          <blockquote className="font-display text-[clamp(1.2rem,2.5vw,1.8rem)] text-charcoal/60 dark:text-[#F5F0EB]/45 leading-snug max-w-2xl italic">
            "I don&apos;t just design interfaces. I build the product behind them."
          </blockquote>
        </div>
      </div>
    </section>
  )
}

function StepCard({ step, delay }: { step: typeof steps[0]; delay: number }) {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className="reveal group"
      style={{ transitionDelay: `${delay}ms` } as React.CSSProperties}
    >
      {/* Number with dot (acts as timeline node on desktop) */}
      <div className="flex items-center gap-3 mb-6 lg:flex-col lg:items-start lg:gap-0">
        <div className="relative flex-shrink-0">
          <div className="w-5 h-5 rounded-full border-2 border-blush bg-cream dark:bg-dark-bg group-hover:bg-blush transition-colors duration-300 relative z-10" />
        </div>
        <span className="lg:mt-4 font-display text-4xl text-blush/20 dark:text-blush/15 group-hover:text-blush/50 transition-colors leading-none">
          {step.num}
        </span>
      </div>

      <h3 className="font-display text-xl text-charcoal dark:text-[#F5F0EB] mb-3 group-hover:text-blush transition-colors duration-300">
        {step.title}
      </h3>
      <p className="text-sm text-stone/70 leading-relaxed">{step.desc}</p>
    </div>
  )
}
