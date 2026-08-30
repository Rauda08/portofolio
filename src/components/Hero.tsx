import { useEffect, useState } from 'react'

const ROLES = [
  'UI/UX Designer',
  'Front-End Developer',
  'Back-End Developer',
  'Product Builder',
]

function useTypewriter(words: string[], speed = 70, pause = 1800) {
  const [displayed, setDisplayed] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'erasing'>('typing')

  useEffect(() => {
    const target = words[wordIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), speed)
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pause)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('erasing'), 300)
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed / 2)
      } else {
        setWordIdx(i => (i + 1) % words.length)
        setPhase('typing')
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, phase, wordIdx, words, speed, pause])

  return displayed
}

function BrowserMockup() {
  const [screen, setScreen] = useState(0)
  const screens = [
    { label: 'e-poinsmandakuras.com', color: '#C4848A' },
    { label: 'perpusbernasbetuah.com', color: '#6B2D3E' },
  ]

  useEffect(() => {
    const t = setInterval(() => setScreen(s => (s + 1) % screens.length), 3000)
    return () => clearInterval(t)
  }, [])

  const c = screens[screen]

  return (
    <div className="w-full max-w-[460px] mx-auto rounded-2xl overflow-hidden shadow-2xl border border-edge dark:border-dark-edge bg-panel dark:bg-dark-card animate-float">
      {/* Chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-[#E8E0D8] dark:bg-[#2A2020] border-b border-edge dark:border-dark-edge">
        <span className="w-3 h-3 rounded-full bg-[#FF6058]" />
        <span className="w-3 h-3 rounded-full bg-[#FFBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#29CA41]" />
        <div className="flex-1 mx-4 h-6 rounded-md bg-[#FAF7F4] dark:bg-[#1A1515] flex items-center px-3 overflow-hidden">
          <span
            key={c.label}
            className="text-[10px] text-stone/60 font-mono transition-all duration-500"
            style={{ animation: 'fadeSlideIn 0.4s ease' }}
          >
            {c.label}
          </span>
        </div>
      </div>

      {/* Mock content */}
      <div className="bg-cream dark:bg-dark-bg p-5 transition-all duration-500">
        {/* Nav */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded" style={{ background: c.color + '44' }} />
            <div className="w-16 h-2.5 rounded-full bg-charcoal/20 dark:bg-[#F5F0EB]/15" />
          </div>
          <div className="flex gap-2">
            <div className="w-10 h-2 rounded-full bg-charcoal/10 dark:bg-[#F5F0EB]/10" />
            <div className="w-10 h-2 rounded-full bg-charcoal/10 dark:bg-[#F5F0EB]/10" />
            <div className="w-14 h-6 rounded transition-colors duration-500" style={{ background: c.color + 'CC' }} />
          </div>
        </div>

        {/* Hero block */}
        <div className="mb-5">
          <div className="w-3/4 h-4 rounded-full bg-charcoal/25 dark:bg-[#F5F0EB]/20 mb-2" />
          <div className="w-1/2 h-3 rounded-full bg-charcoal/12 dark:bg-[#F5F0EB]/10 mb-4" />
          <div className="flex gap-2">
            <div className="w-24 h-8 rounded transition-colors duration-500" style={{ background: c.color }} />
            <div className="w-24 h-8 rounded border border-edge dark:border-dark-edge" />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[0.22, 0.18, 0.14].map((a, i) => (
            <div key={i} className="rounded-lg p-3 transition-colors duration-500" style={{ background: c.color + Math.round(a * 255).toString(16).padStart(2, '0') }}>
              <div className="w-8 h-3 rounded-full bg-charcoal/20 dark:bg-[#F5F0EB]/15 mb-1.5" />
              <div className="w-12 h-4 rounded-full bg-charcoal/30 dark:bg-[#F5F0EB]/20" />
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="rounded-lg border border-edge dark:border-dark-edge overflow-hidden">
          {[1, 2, 3].map(i => (
            <div key={i} className={`flex items-center gap-3 px-3 py-2.5 ${i !== 3 ? 'border-b border-edge dark:border-dark-edge' : ''}`}>
              <div className="w-5 h-5 rounded-full transition-colors duration-500" style={{ background: c.color + '44' }} />
              <div className="flex-1 h-2 rounded-full bg-charcoal/12 dark:bg-[#F5F0EB]/10" />
              <div className="w-12 h-5 rounded-full transition-colors duration-500" style={{ background: c.color + '28' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FloatingCodeCard() {
  return (
    <div className="absolute -left-6 bottom-14 lg:-left-14 w-48 rounded-xl border border-edge dark:border-dark-edge bg-charcoal dark:bg-dark-card shadow-xl p-4 animate-float2 hidden sm:block">
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-blush" />
        <span className="text-[10px] font-mono text-[#F5F0EB]/50">App.tsx</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex gap-1.5 items-center">
          <span className="text-[9px] font-mono text-[#C4848A]">const</span>
          <span className="text-[9px] font-mono text-[#B5727A]">Design</span>
          <span className="text-[9px] font-mono text-[#F5F0EB]/40">= () =&gt;</span>
        </div>
        <div className="pl-3 space-y-1">
          <div className="h-1.5 w-24 rounded-full bg-[#F5F0EB]/15" />
          <div className="h-1.5 w-20 rounded-full bg-[#F5F0EB]/10" />
          <div className="h-1.5 w-28 rounded-full bg-[#F5F0EB]/15" />
        </div>
        <div className="h-1.5 w-8 rounded-full bg-[#C4848A]/40 mt-1" />
      </div>
    </div>
  )
}

function FloatingLayersCard() {
  return (
    <div className="absolute -right-2 top-6 lg:-right-8 w-40 rounded-xl border border-edge dark:border-dark-edge bg-cream dark:bg-dark-card shadow-xl p-3 animate-float3 hidden sm:block">
      <div className="text-[9px] font-mono text-stone/60 mb-2 uppercase tracking-widest">Layers</div>
      {[
        { label: 'Header', color: '#C4848A40' },
        { label: 'Navigation', color: '#B5727A30' },
        { label: 'Hero Section', color: '#6B2D3E20' },
        { label: 'Dashboard', color: '#C4848A25' },
      ].map((layer, i) => (
        <div key={i} className="flex items-center gap-2 py-1.5 border-b border-edge/50 dark:border-dark-edge/50 last:border-0">
          <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: layer.color }} />
          <span className="text-[9px] text-charcoal/70 dark:text-[#F5F0EB]/70">{layer.label}</span>
        </div>
      ))}
    </div>
  )
}

function FloatingShippedBadge() {
  return (
    <div className="absolute -right-4 bottom-10 lg:-right-10 animate-float4 hidden sm:block">
      <div className="rounded-full border border-blush/40 bg-cream dark:bg-dark-bg shadow-lg px-4 py-2 flex items-center gap-2.5">
        <span className="w-2 h-2 rounded-full bg-blush animate-pulse flex-shrink-0" />
        <div>
          <div className="text-[10px] font-medium text-charcoal dark:text-[#F5F0EB] leading-none">2 live products</div>
          <div className="text-[9px] text-stone/55 leading-none mt-0.5">shipped end-to-end</div>
        </div>
      </div>
    </div>
  )
}

function FloatingToolChips() {
  const tools = ['Figma', 'React', 'Laravel', 'MySQL']
  return (
    <div className="absolute -left-4 top-12 lg:-left-12 animate-float3 hidden lg:block">
      <div className="bg-cream dark:bg-dark-card border border-edge dark:border-dark-edge rounded-xl shadow-lg p-3">
        <div className="text-[9px] uppercase tracking-widest text-stone/50 mb-2">Stack</div>
        <div className="flex flex-col gap-1.5">
          {tools.map((t, i) => (
            <div key={t} className="flex items-center gap-2" style={{ animationDelay: `${i * 100}ms` }}>
              <span className="w-1.5 h-1.5 rounded-full bg-blush/60" />
              <span className="text-[10px] font-mono text-charcoal/70 dark:text-[#F5F0EB]/65">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const role = useTypewriter(ROLES, 65, 2000)

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-[68px] bg-cream dark:bg-dark-bg relative overflow-hidden"
    >
      {/* Animated background blobs */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none blur-3xl animate-blob"
        style={{ background: 'radial-gradient(circle, #C4848A18, #6B2D3E10)', opacity: 0.6 }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full pointer-events-none blur-3xl animate-blob2"
        style={{ background: 'radial-gradient(circle, #B5727A12, #C4848A08)', opacity: 0.5 }}
        aria-hidden="true"
      />

      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #C4848A 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          opacity: 0.035,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">

          {/* Left: text */}
          <div>
            {/* Badge */}
            <div className="hero-anim inline-flex items-center gap-2 mb-8" style={{ animationDelay: '0.1s' }}>
              <span className="w-6 h-px bg-blush" />
              <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium">Portfolio 2026</span>
            </div>

            {/* Main headline */}
            <h1
              className="hero-anim font-display text-[clamp(2.4rem,5.5vw,4.2rem)] leading-[1.05] text-charcoal dark:text-[#F5F0EB] mb-2"
              style={{ animationDelay: '0.22s' }}
            >
              Hi, I&apos;m
              <br />
              <span className="italic text-gradient">Raudatul Jannah.</span>
            </h1>

            {/* Typewriter role */}
            <div className="hero-anim flex items-center gap-2 mb-6" style={{ animationDelay: '0.34s' }}>
              <span className="text-base lg:text-lg text-charcoal/60 dark:text-[#F5F0EB]/55 font-light min-w-[220px]">
                {role}
              </span>
              <span className="w-0.5 h-5 bg-blush animate-blink" />
            </div>

            {/* Tagline */}
            <p
              className="hero-anim text-base text-charcoal/55 dark:text-[#F5F0EB]/50 leading-[1.85] mb-4 max-w-[460px]"
              style={{ animationDelay: '0.46s' }}
            >
              A fresh graduate in Information Technology who designs and builds full websites from scratch.
            </p>
            <p
              className="hero-anim text-base text-charcoal/45 dark:text-[#F5F0EB]/40 leading-[1.85] mb-10 max-w-[460px]"
              style={{ animationDelay: '0.54s' }}
            >
              I&apos;ve shipped two live products end-to-end: from first sketch in Figma to a working site real users interact with today.
            </p>

            {/* CTA */}
            <div className="hero-anim flex flex-wrap gap-4 items-center mb-8" style={{ animationDelay: '0.62s' }}>
              <a
                href="#projects"
                className="px-7 py-3.5 bg-blush hover:bg-rose text-white text-sm tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-blush/30 hover:-translate-y-0.5 active:translate-y-0"
                style={{ letterSpacing: '0.1em' }}
              >
                View My Work
              </a>
            </div>

            {/* GitHub */}
            <div className="hero-anim" style={{ animationDelay: '0.70s' }}>
              <a
                href="https://github.com/Rauda08"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-charcoal/45 dark:text-[#F5F0EB]/40 hover:text-blush transition-colors group"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span>GitHub</span>
                <span className="group-hover:translate-x-0.5 transition-transform">↗</span>
              </a>
            </div>
          </div>

          {/* Right: animated visual */}
          <div className="relative flex justify-center items-center lg:justify-end px-8 lg:px-4">
            <BrowserMockup />
            <FloatingCodeCard />
            <FloatingLayersCard />
            <FloatingShippedBadge />
            <FloatingToolChips />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="animate-nudge absolute bottom-8 left-1/2 flex flex-col items-center gap-2 opacity-35" aria-hidden="true">
        <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/50 dark:text-[#F5F0EB]/40">Scroll</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  )
}
