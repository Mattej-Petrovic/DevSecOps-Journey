import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MapTrifold,
  ShieldCheck,
  Cloud,
  Siren,
  ChartBar,
  Terminal,
} from '@phosphor-icons/react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

// ── Typing animation hook ──────────────────────────────────────────────────
// enabled: set to false to hold off until a previous sequence finishes
function useTypingEffect(text, { startDelay = 600, speed = 45, enabled = true } = {}) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!enabled) return
    let timeout
    let i = 0
    timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
      return () => clearInterval(interval)
    }, startDelay)
    return () => clearTimeout(timeout)
  }, [text, startDelay, speed, enabled])

  return { displayed, done }
}

// ── Count-up hook ──────────────────────────────────────────────────────────
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const start = performance.now()
          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1)
            // ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

// ── Stat card ──────────────────────────────────────────────────────────────
function StatCard({ value, suffix = '', label, detail, isText = false }) {
  const { count, ref } = useCountUp(isText ? 0 : value)

  return (
    <div
      ref={ref}
      className="relative rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm p-6"
    >
      {/* emerald top-edge glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-60 rounded-t-xl" />
      <div className="font-mono text-4xl font-semibold text-[var(--accent)] tabular-nums">
        {isText ? value : count}
        {!isText && suffix}
      </div>
      <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{label}</div>
      {detail && (
        <div className="mt-1 text-xs text-[var(--text-muted)]">{detail}</div>
      )}
    </div>
  )
}

// ── Nav card ───────────────────────────────────────────────────────────────
const navCards = [
  {
    icon: MapTrifold,
    title: 'Min resa',
    desc: '10 veckor i kronologisk ordning',
    route: '/resa',
  },
  {
    icon: ShieldCheck,
    title: 'SRE i praktiken',
    desc: 'Metodik, incidenthantering, resiliens',
    route: '/sre',
  },
  {
    icon: Cloud,
    title: 'Molnarkitektur',
    desc: 'Kostnad, säkerhet, compliance',
    route: '/moln',
  },
  {
    icon: Siren,
    title: 'Incidentrespons',
    desc: 'Post-mortems från kursen',
    route: '/incident',
  },
  {
    icon: ChartBar,
    title: 'Data & Statistik',
    desc: 'Siffrorna bakom resan',
    route: '/data',
  },
  {
    icon: Terminal,
    title: 'Mitt labb',
    desc: 'Verktygen jag använde',
    route: '/labb',
  },
]

const cardContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
}

function NavCard({ icon: Icon, title, desc, route }) {
  return (
    <motion.div variants={cardVariants}>
      <Link
        to={route}
        className="group relative flex flex-col gap-3 rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]/40 hover:shadow-[0_0_20px_var(--accent-glow)]"
      >
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center rounded-lg bg-[var(--bg-card)] p-2 text-[var(--accent)] transition-colors duration-300 group-hover:bg-[var(--accent)]/10">
            <Icon size={20} weight="duotone" />
          </span>
          <h3 className="font-semibold text-[var(--text-primary)] text-sm">{title}</h3>
        </div>
        <p className="text-xs text-[var(--text-muted)] leading-relaxed">{desc}</p>
        {/* Bottom edge emerald glow on hover */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-50 rounded-b-xl" />
      </Link>
    </motion.div>
  )
}

// ── Hero stagger variants ──────────────────────────────────────────────────
const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const SUBTITLE = '11 veckor DevSecOps — Individuell reflektion'
const INTRO =
  'Jag heter Mattej Petrovic, cybersäkerhetsstudent på Chas Academy i Malmö. Det här är min individuella reflektion från DevSecOps-kursen — 11 veckor av molnsäkerhet, CI/CD-pipelines, containers och SRE-principer.'

// ── Main component ─────────────────────────────────────────────────────────
export default function Home() {
  const { displayed: subtitle, done: subtitleDone } = useTypingEffect(SUBTITLE, {
    startDelay: 400,
    speed: 45,
  })
  // Intro starts only after subtitle is fully typed
  const { displayed: intro, done: introDone } = useTypingEffect(INTRO, {
    startDelay: 120,
    speed: 18,
    enabled: subtitleDone,
  })

  return (
    <PageTransition>
      {/* ── HERO ── */}
      <section className="relative flex min-h-[85dvh] flex-col items-center justify-center px-6 text-center overflow-hidden">
        {/* Background: subtle radial emerald glow + faint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(16,185,129,0.07) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        <motion.div
          className="relative z-10 flex flex-col items-center gap-6"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Title */}
          <motion.h1
            variants={heroItem}
            className="font-mono text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl md:text-7xl"
          >
            <span className="text-[var(--accent)]">~</span>/.devsecops/
            <span className="text-[var(--accent)]">mattej</span>
          </motion.h1>

          {/* Typing subtitle */}
          <motion.div
            variants={heroItem}
            className="font-mono text-base text-[var(--text-muted)] sm:text-lg min-h-[1.75rem]"
            aria-label={SUBTITLE}
          >
            {subtitle}
            {/* cursor shows on subtitle while typing, hides once intro cursor takes over */}
            {!subtitleDone && (
              <span className="ml-0.5 inline-block h-[1.1em] w-[2px] align-middle bg-[var(--accent)]" />
            )}
          </motion.div>

          {/* Intro text — typed sequentially after subtitle */}
          <motion.p
            variants={heroItem}
            className="max-w-xl text-[var(--text-muted)] leading-relaxed text-base sm:text-lg min-h-[3rem]"
            aria-label={INTRO}
          >
            {intro}
            {/* blinking cursor while typing intro; stays blinking when done */}
            {subtitleDone && (
              <span
                className="ml-0.5 inline-block h-[1.1em] w-[2px] align-middle bg-[var(--accent)]"
                style={{ animation: introDone ? 'blink 1s step-end infinite' : 'none' }}
              />
            )}
          </motion.p>

          {/* Scroll hint */}
          <motion.div
            variants={heroItem}
            className="mt-4 flex flex-col items-center gap-1 text-[var(--text-muted)] opacity-60"
          >
            <span className="text-xs font-mono tracking-widest uppercase">Scrolla</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-4 w-px bg-[var(--text-muted)]"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* ── QUICK STATS ── */}
      <SectionReveal>
        <section className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 py-16">
          <h2 className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-8">
            // kursen i siffror
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard value={10} label="Veckor" detail="kursveckor genomförda" />
            <StatCard value={97} suffix="%" label="Närvaro" detail="31 av 35 dagar" />
            <StatCard value={2} label="Labbar" detail="godkända, individuella" />
            <StatCard value={2} label="Support tickets" detail="skrivna och lösta" />
          </div>
        </section>
      </SectionReveal>

      {/* ── NAV CARDS ── */}
      <SectionReveal>
        <section className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 py-8 pb-24">
          <h2 className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-8">
            // utforska
          </h2>
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            variants={cardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {navCards.map((card) => (
              <NavCard key={card.route} {...card} />
            ))}
          </motion.div>
        </section>
      </SectionReveal>
    </PageTransition>
  )
}
