import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
// useState retained for ProjectShowcase internal state
import kopiLogin from '../imports/image-34.png'
import kopiDashboard from '../imports/image-35.png'
import kopiPemesanan1 from '../imports/image-36.png'
import kopiPemesanan2 from '../imports/image-37.png'
import kopiPemesanan3 from '../imports/image-38.png'
import kopiTransaksi1 from '../imports/image-39.png'
import kopiTransaksi2 from '../imports/image-40.png'
import kopiTransaksi3 from '../imports/image-41.png'
import kopiTransaksi4 from '../imports/image-42.png'
import kopiTransaksi5 from '../imports/image-43.png'
import kopiQris from '../imports/image-44.png'
import kopiMenu from '../imports/image-45.png'
import epoinHero from '../imports/image-1.png'
import epoinInfo from '../imports/image-2.png'
import epoinDashboard from '../imports/image-3.png'
import epoinLaporan from '../imports/image-4.png'
import epoinAdminDash from '../imports/image-8.png'
import epoinMob1 from '../imports/image-9.png'
import epoinMob2 from '../imports/image-10.png'
import epoinMob3 from '../imports/image-11.png'
import epoinMob4 from '../imports/image-12.png'
import epoinMob5 from '../imports/image-13.png'
import perpusLanding from '../imports/image-14.png'
import perpusKatalog from '../imports/image-15.png'
import perpusLogin from '../imports/image-16.png'
import perpusDashboard from '../imports/image-17.png'
import perpusDataBuku from '../imports/image-18.png'
import perpusAnggota from '../imports/image-19.png'
import perpusPeminjaman from '../imports/image-20.png'
import perpusLaporan from '../imports/image-21.png'
import perpusSanksi from '../imports/image-22.png'
import perpusKunjungan from '../imports/image-23.png'

const projects = [
  {
    num: '01',
    title: 'E-Poin SMANDA Kuras',
    category: 'School Management Website',
    tags: ['Full-Stack', 'Web Development', 'UI/UX'],
    role: 'UI/UX Designer & Full-Stack Web Developer',
    year: '2024',
    desc: 'A web-based system to support student point management at SMAN 2 Pangkalan Kuras — transparent, real-time, and accessible to teachers, admins, and parents without login.',
    tech: ['React', 'Vite', 'Laravel', 'PHP', 'MySQL', 'JavaScript', 'Git'],
    contributions: ['UI/UX Design', 'Front-End Development', 'Back-End Development', 'Database', 'Deployment'],
    liveUrl: 'https://e-poinsmandakuras.com/',
    caseStudy: null,
    screens: [epoinHero, epoinAdminDash, epoinDashboard, epoinLaporan, epoinInfo],
    mobileScreens: [epoinMob1, epoinMob2, epoinMob3, epoinMob4, epoinMob5],
    accent: '#C4848A',
    siteLabel: 'e-poinsmandakuras.com',
    screenLabels: ['Landing', 'Dashboard Admin', 'Guru Piket', 'Laporan & Cetak', 'Info Sistem'],
    screensAspectRatio: '9/4',
  },
  {
    num: '02',
    title: 'Perpustakaan SMAN Bernas Binsus',
    category: 'Library Management System',
    tags: ['Full-Stack', 'Web Development', 'UI/UX'],
    role: 'UI/UX Designer & Full-Stack Web Developer',
    year: '2024',
    desc: 'A school library management system built with User-Centered Design. Features book search, barcode scanning, borrowing management, and PDF export for reports.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    contributions: ['Problem', 'Research', 'UX Design', 'UI Design', 'Development', 'Result'],
    liveUrl: 'https://perpusbernasbetuah.com',
    caseStudy: null,
    screens: [perpusLanding, perpusKatalog, perpusLogin, perpusDashboard, perpusDataBuku, perpusAnggota, perpusPeminjaman, perpusLaporan, perpusSanksi, perpusKunjungan],
    mobileScreens: [],
    accent: '#6B2D3E',
    siteLabel: 'perpustakaan-smanbernasbinsus',
    screenLabels: ['Landing', 'Katalog Buku', 'Login', 'Dashboard', 'Data Buku', 'Data Anggota', 'Peminjaman', 'Laporan', 'Sanksi', 'Input Kunjungan'],
    screensAspectRatio: '9/4',
  },
  {
    num: '03',
    title: 'Kopi Desa POS System',
    category: 'Point of Sale — UI/UX Design',
    tags: ['UI/UX'],
    role: 'UI/UX Designer',
    year: '2024',
    desc: 'A point-of-sale desktop application designed for a local coffee shop — covering the full cashier workflow from login and order input to payment processing, transaction history, and sales analytics.',
    tech: ['Figma', 'UI/UX Design', 'Prototyping'],
    contributions: ['User Research', 'Wireframing', 'UI Design', 'Prototyping'],
    liveUrl: null,
    caseStudy: null,
    screens: [kopiLogin, kopiDashboard, kopiPemesanan1, kopiPemesanan2, kopiPemesanan3, kopiMenu, kopiTransaksi1, kopiTransaksi2, kopiTransaksi3, kopiTransaksi4, kopiTransaksi5, kopiQris],
    mobileScreens: [],
    accent: '#7A5230',
    siteLabel: 'kopi-desa — pos system',
    screenLabels: ['Login', 'Dashboard', 'Input Pesanan', 'Detail Menu', 'Validasi Pesanan', 'Informasi Menu', 'Cari Transaksi', 'Struk Pembayaran', 'Pilih Metode Bayar', 'Bayar Kartu', 'Bayar Tunai', 'Bayar QRIS'],
    screensAspectRatio: '16/10',
  },
]

// iPhone 13 aspect ratio: 390 × 844 = 9:19.5
const IPHONE_RATIO = '390/844'

function ProjectShowcase({
  screens = [],
  mobileScreens = [],
  siteLabel = '',
  screenLabels = [],
  liveUrl,
  screensAspectRatio = '9/4',
}: {
  screens?: string[]
  mobileScreens?: string[]
  siteLabel?: string
  screenLabels?: string[]
  liveUrl?: string | null
  screensAspectRatio?: string
}) {
  const MOBILE_IDX = screens.length // mobile gallery is index after all desktop
  const [active, setActive] = useState(0)
  const isMobile = active === MOBILE_IDX

  return (
    <div className="w-full space-y-3">
      {/* Main display */}
      <div className="w-full rounded-xl overflow-hidden border border-edge dark:border-dark-edge shadow-xl bg-[#E8E0D8] dark:bg-[#2A2020]">
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-edge/50 dark:border-dark-edge/50">
          <span className="w-3 h-3 rounded-full bg-[#FF6058]" />
          <span className="w-3 h-3 rounded-full bg-[#FFBC2E]" />
          <span className="w-3 h-3 rounded-full bg-[#29CA41]" />
          <div className="flex-1 mx-3 h-6 rounded-md bg-cream dark:bg-dark-bg flex items-center px-3 gap-1.5">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-stone/40 flex-shrink-0">
              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="text-[10px] text-stone/50 font-mono truncate">
              {(isMobile || screens.length === 0) ? `mobile — ${siteLabel}` : siteLabel}
            </span>
          </div>
          {!isMobile && liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer"
              className="text-[10px] text-blush hover:underline hidden sm:block flex-shrink-0">
              Visit ↗
            </a>
          )}
        </div>

        {/* Desktop screenshots */}
        <div
          className={`relative overflow-hidden bg-[#f5f2ee] dark:bg-[#1a1a1a] ${isMobile ? 'hidden' : 'block'}`}
          style={{ aspectRatio: screensAspectRatio }}
        >
          {screens.map((src, i) => (
            <img key={i} src={src}
              alt={screenLabels[i] ?? `Screenshot ${i + 1}`}
              className={`absolute inset-0 w-full h-full object-cover object-left-top transition-opacity duration-500 ${active === i ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />
          ))}
        </div>

        {/* Mobile gallery — iPhone 13 frames */}
        {mobileScreens.length > 0 && (
          <div
            className={`bg-[#111] ${isMobile || screens.length === 0 ? 'block' : 'hidden'}`}
            style={{ padding: '20px 16px' }}
          >
            <div className="flex gap-3 justify-center items-end">
              {mobileScreens.map((src, i) => (
                <div key={i} className="flex-shrink-0 relative" style={{ width: `calc((100% - ${(mobileScreens.length - 1) * 12}px) / ${mobileScreens.length})` }}>
                  <div
                    className={`relative rounded-[18%/9%] overflow-hidden border-[3px] shadow-2xl bg-black transition-all duration-200 ${screens.length === 0 && active === i ? 'border-blush/80' : 'border-[#3a3a3a]'}`}
                    style={{ aspectRatio: IPHONE_RATIO }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30%] h-[4%] bg-[#3a3a3a] rounded-b-full z-10" />
                    <img src={src} alt={screenLabels[i] ?? `Mobile ${i + 1}`} className="w-full h-full object-cover object-top" />
                  </div>
                  <p className="text-center text-[8px] text-[#ffffff]/40 mt-1.5 truncate px-1">
                    {screenLabels[i] ?? `Screen ${i + 1}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail strip */}
      <div className="flex gap-1.5 items-end overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
        {/* Desktop thumbnails */}
        {screens.map((src, i) => (
          <button key={i} onClick={() => setActive(i)}
            title={screenLabels[i] ?? `Screen ${i + 1}`}
            className={`flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${active === i ? 'border-blush' : 'border-edge dark:border-dark-edge opacity-55 hover:opacity-90'}`}
            style={{ width: '80px', aspectRatio: screensAspectRatio }}
            aria-label={screenLabels[i] ?? `Screenshot ${i + 1}`}
          >
            <img src={src} alt="" className="w-full h-full object-cover object-left-top" aria-hidden="true" />
          </button>
        ))}

        {/* When no desktop screens: show individual mobile thumbnails */}
        {screens.length === 0 && mobileScreens.map((src, i) => (
          <button key={i} onClick={() => setActive(i)}
            title={screenLabels[i] ?? `Screen ${i + 1}`}
            className={`flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${active === i ? 'border-blush' : 'border-edge dark:border-dark-edge opacity-55 hover:opacity-90'}`}
            style={{ width: '28px', aspectRatio: IPHONE_RATIO }}
            aria-label={screenLabels[i] ?? `Screen ${i + 1}`}
          >
            <img src={src} alt="" className="w-full h-full object-cover object-top" aria-hidden="true" />
          </button>
        ))}

        {/* Mobile toggle (only when desktop screens also exist) */}
        {screens.length > 0 && mobileScreens.length > 0 && (
          <button onClick={() => setActive(MOBILE_IDX)}
            title="Mobile view"
            className={`flex-shrink-0 rounded-md overflow-hidden border-2 transition-all duration-200 ${active === MOBILE_IDX ? 'border-blush' : 'border-edge dark:border-dark-edge opacity-55 hover:opacity-90'}`}
            style={{ width: '20px', aspectRatio: IPHONE_RATIO }}
            aria-label="Mobile screenshots"
          >
            <img src={mobileScreens[0]} alt="" className="w-full h-full object-cover object-top" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}

function PlaceholderShowcase({ project }: { project: typeof projects[0] }) {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-edge dark:border-dark-edge bg-panel dark:bg-dark-card">
      <div className="flex items-center gap-2 px-4 py-3 bg-[#E8E0D8]/60 dark:bg-[#2A2020]/60 border-b border-edge/50 dark:border-dark-edge/50">
        <span className="w-3 h-3 rounded-full bg-[#FF6058]/70" />
        <span className="w-3 h-3 rounded-full bg-[#FFBC2E]/70" />
        <span className="w-3 h-3 rounded-full bg-[#29CA41]/70" />
        <div className="flex-1 mx-3 h-5 rounded bg-cream/60 dark:bg-dark-bg/60" />
      </div>
      <div
        className="flex items-center justify-center"
        style={{ aspectRatio: '16/8', background: `linear-gradient(135deg, ${project.accent}10, ${project.accent}06)` }}
      >
        <div className="text-center">
          <div className="font-display text-7xl mb-3 opacity-15" style={{ color: project.accent }}>
            {project.num}
          </div>
          <p className="text-[12px] text-stone/50 uppercase tracking-widest">Screenshots coming soon</p>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const headerRef = useScrollReveal()

  return (
    <section id="projects" className="py-16 lg:py-24 bg-cream dark:bg-dark-bg border-t border-edge dark:border-dark-edge">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="reveal mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] uppercase tracking-[0.2em] text-blush font-medium" style={{ letterSpacing: '0.18em' }}>
              Projects
            </span>
            <span className="w-12 h-px bg-blush/40" />
          </div>
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16 items-end">
            <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.1] text-charcoal dark:text-[#F5F0EB]">
              Selected Work
            </h2>
            <p className="text-base text-charcoal/55 dark:text-[#F5F0EB]/50 leading-[1.8] lg:pb-1">
              A few projects where I designed, built, and shipped the entire product — from first sketch to live deployment.
            </p>
          </div>
        </div>

        {/* Projects list */}
        <div className="space-y-24 lg:space-y-36">
          {projects.map((project, idx) => (
            <ProjectRow key={project.num} project={project} flipped={idx % 2 !== 0} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({
  project,
  flipped,
}: {
  project: typeof projects[0]
  flipped: boolean
}) {
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <article ref={ref} className="reveal project-card group">
      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Visual — order-first on mobile always, swap on desktop via order */}
        <div className={`min-w-0 ${flipped ? 'lg:order-2' : 'lg:order-1'}`}>
          {project.screens.length > 0
            ? <ProjectShowcase
                screens={project.screens}
                mobileScreens={project.mobileScreens}
                siteLabel={project.siteLabel}
                screenLabels={project.screenLabels}
                liveUrl={project.liveUrl}
                screensAspectRatio={project.screensAspectRatio}
              />
            : <PlaceholderShowcase project={project} />
          }
        </div>

        {/* Text */}
        <div className={`min-w-0 ${flipped ? 'lg:order-1' : 'lg:order-2'}`}>
          {/* Project number + category */}
          <div className="flex items-center gap-3 mb-6">
            <span className="font-display text-5xl leading-none" style={{ color: project.accent + '30' }}>
              {project.num}
            </span>
            <div>
              <div className="text-[11px] uppercase tracking-[0.15em] text-stone/55">{project.category}</div>
              <div className="text-[11px] uppercase tracking-[0.15em] text-blush/70">{project.year}</div>
            </div>
          </div>

          <h3 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] text-charcoal dark:text-[#F5F0EB] mb-2 group-hover:text-blush transition-colors duration-300 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm text-stone/65 mb-5 italic">{project.role}</p>

          <p className="text-base text-charcoal/60 dark:text-[#F5F0EB]/55 leading-relaxed mb-7">
            {project.desc}
          </p>

          {/* Contributions */}
          <div className="mb-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-stone/50 mb-3">Contributions</p>
            <div className="flex flex-wrap gap-1.5">
              {project.contributions.map(c => (
                <span key={c} className="text-[11px] text-charcoal/60 dark:text-[#F5F0EB]/55 border border-blush/25 px-2.5 py-1 hover:border-blush hover:text-blush transition-all duration-200">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Tech */}
          {project.tech.length > 0 && (
            <div className="mb-7">
              <p className="text-[10px] uppercase tracking-[0.18em] text-stone/50 mb-3">Technology</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="text-[11px] font-mono text-stone/60 bg-panel dark:bg-dark-card border border-edge dark:border-dark-edge px-2.5 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-wrap gap-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-charcoal dark:text-[#F5F0EB] border-b border-charcoal/30 dark:border-[#F5F0EB]/30 hover:border-blush hover:text-blush transition-all duration-200 pb-0.5 group/link"
              >
                View Live Website
                <span className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">↗</span>
              </a>
            )}
            <a
              href={project.caseStudy ?? '#projects'}
              className="inline-flex items-center gap-2 text-sm text-stone/55 hover:text-blush transition-colors duration-200 group/cs"
            >
              View Case Study
              <span className="group-hover/cs:translate-x-0.5 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
