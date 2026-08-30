import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  const headRef = useScrollReveal()
  const card1 = useScrollReveal()
  const card2 = useScrollReveal()
  const card3 = useScrollReveal()

  return (
    <section id="contact" className="py-16 lg:py-24 bg-cream dark:bg-dark-bg border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
            Contact
          </span>
          <span className="w-12 h-px bg-blush/40" />
        </div>

        {/* Headline */}
        <div ref={headRef} className="reveal mb-20">
          <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[1.0] text-charcoal dark:text-[#F5F0EB] max-w-4xl">
            Get in touch.
            <br />
            <span className="italic text-blush">I&apos;d love to connect.</span>
          </h2>
        </div>

        {/* Contact grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-edge dark:bg-dark-edge border border-edge dark:border-dark-edge">
          {/* Email */}
          <a
            ref={card1}
            href="mailto:raudatljnnh18@gmail.com"
            className="reveal group bg-cream dark:bg-dark-bg p-8 hover:bg-panel dark:hover:bg-dark-card transition-all duration-300 hover:-translate-y-1"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/50 mb-4" style={{ letterSpacing: '0.18em' }}>Email</p>
            <p className="text-base text-charcoal dark:text-[#F5F0EB] group-hover:text-blush transition-colors duration-300 leading-snug">
              raudatljnnh18@gmail.com
            </p>
            <span className="block mt-4 text-blush/0 group-hover:text-blush/60 transition-colors text-lg leading-none">→</span>
          </a>

          {/* Phone */}
          <a
            ref={card2}
            href="tel:081329427016"
            className="reveal reveal-delay-2 group bg-cream dark:bg-dark-bg p-8 hover:bg-panel dark:hover:bg-dark-card transition-all duration-300 hover:-translate-y-1"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/50 mb-4" style={{ letterSpacing: '0.18em' }}>Phone</p>
            <p className="text-base text-charcoal dark:text-[#F5F0EB] group-hover:text-blush transition-colors duration-300 leading-snug">
              081329427016
            </p>
            <span className="block mt-4 text-blush/0 group-hover:text-blush/60 transition-colors text-lg leading-none">→</span>
          </a>

          {/* GitHub */}
          <a
            ref={card3}
            href="https://github.com/Rauda08"
            target="_blank"
            rel="noopener noreferrer"
            className="reveal reveal-delay-4 group bg-cream dark:bg-dark-bg p-8 hover:bg-panel dark:hover:bg-dark-card transition-all duration-300 hover:-translate-y-1"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-stone/50 mb-4" style={{ letterSpacing: '0.18em' }}>GitHub</p>
            <p className="text-base text-charcoal dark:text-[#F5F0EB] group-hover:text-blush transition-colors duration-300 leading-snug">
              github.com/Rauda08
            </p>
            <span className="block mt-4 text-blush/0 group-hover:text-blush/60 transition-colors text-lg leading-none">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
