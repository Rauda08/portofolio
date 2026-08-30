import { useScrollReveal } from '../hooks/useScrollReveal'

const skillGroups = [
  { label: 'Design',      items: ['Figma', 'Canva'] },
  { label: 'Front-End',   items: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite'] },
  { label: 'Back-End',    items: ['PHP', 'Laravel', 'REST API'] },
  { label: 'Database',    items: ['MySQL'] },
  { label: 'Development', items: ['Git', 'GitHub', 'VS Code'] },
]

function SkillRow({ group, delay }: { group: typeof skillGroups[0]; delay: number }) {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${delay} py-7 lg:py-8 flex flex-col sm:flex-row gap-5 sm:gap-12 items-start sm:items-center border-b border-[#2D2525] last:border-0`}
    >
      <div className="w-28 flex-shrink-0">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#F5F0EB]/35 font-medium" style={{ letterSpacing: '0.15em' }}>
          {group.label}
        </span>
      </div>
      <div className="flex flex-wrap gap-2.5">
        {group.items.map((item, i) => (
          <span
            key={item}
            className="text-[13px] text-[#F5F0EB]/70 border border-[#2D2525] hover:border-blush hover:text-blush px-4 py-2 transition-all duration-300 cursor-default hover:bg-blush/5 hover:-translate-y-0.5"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const headerRef = useScrollReveal()
  const subtitleRef = useScrollReveal()

  return (
    <section id="skills" className="py-16 lg:py-24 bg-charcoal dark:bg-[#0A0808] border-t border-[#2D2525]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div ref={headerRef} className="reveal">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
                Stack
              </span>
              <span className="w-12 h-px bg-blush/40" />
            </div>
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] text-[#F5F0EB]">
              Tools I work with
            </h2>
          </div>
          <p ref={subtitleRef} className="reveal reveal-delay-2 text-sm text-[#F5F0EB]/45 max-w-xs leading-relaxed">
            The technologies and tools I use across design and development.
          </p>
        </div>

        {/* Skills rows — each staggered */}
        <div>
          {skillGroups.map((group, i) => (
            <SkillRow key={group.label} group={group} delay={Math.min(i + 1, 8)} />
          ))}
        </div>
      </div>
    </section>
  )
}
