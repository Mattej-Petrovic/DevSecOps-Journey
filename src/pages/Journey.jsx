import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, CaretDown } from '@phosphor-icons/react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

// ── Week data ──────────────────────────────────────────────────────────────
const weeks = [
  {
    id: 1,
    title: 'Grunden läggs',
    text: 'Första veckan handlade om att förstå vad DevSecOps faktiskt är, inte bara ett begrepp utan ett sätt att integrera säkerhet i hela utvecklingsflödet från dag ett. Git och GitHub var bekanta sedan innan, men att sätta upp en gemensam repo-struktur med branch-regler och förstå varför det spelar roll var en annan sak.',
    milestones: ['Git & GitHub', 'DevSecOps-intro', 'Branch-strategi'],
    award: null,
    intensity: 0.25,
  },
  {
    id: 2,
    title: 'Containers och Docker',
    text: 'Första kontakten med Docker. Konceptet med att packa en applikation och alla dess beroenden i en container så att den körs likadant oavsett miljö var nytt och tog ett tag att landa. Byggde första Dockerfile och körde igång en container lokalt.',
    milestones: ['Docker basics', 'Dockerfile', 'Container-konceptet'],
    award: null,
    intensity: 0.35,
  },
  {
    id: 3,
    title: 'Docker Compose och orkestrering',
    text: 'Gick djupare i Docker. Health checks, multi-container setup med Docker Compose, och MongoDB via mongosh. Felsökning av kommandon som inte fungerade som förväntat. Inga stora blockers, men det krävde tålamod att förstå hur containers pratar med varandra.',
    milestones: ['Docker Compose', 'Health checks', 'MongoDB', 'Multi-container'],
    award: null,
    intensity: 0.45,
  },
  {
    id: 4,
    title: 'CI/CD och säkerhetsgates',
    text: 'Veckan som förändrade hur jag ser på säkerhet i praktiken. Byggde en GitHub Actions-pipeline med Trivy scanning och branch protection, main går fysiskt inte att merga till om säkerhetsscannen failar. Inte ett lager man lägger på efteråt, utan inbyggt i processen.',
    milestones: ['GitHub Actions', 'Trivy-scanning', 'Branch protection', 'CI/CD-pipeline'],
    award: null,
    intensity: 0.52,
  },
  {
    id: 5,
    title: 'Kubernetes',
    text: 'Deployade appen på ett lokalt Kind-kluster i namespace m4k-pipeline. Backend och frontend med 2 repliker vardera, hälsoprober och resource requests/limits på plats. HPA visade cpu: <unknown> — metrics-server saknas i lokala klustret. Flaggade det som observation istället för att ignorera det.',
    milestones: ['Kind-kluster', 'Deployments', 'Health probes', 'Rolling updates'],
    award: 'Rolling Update Expert',
    intensity: 0.62,
  },
  {
    id: 6,
    title: 'Produktion i GKE',
    text: 'Första riktiga produktionsdeployment, alla services uppe i GKE, sidan publikt nåbar med HTTPS. Stötte på permissions-problem tidigt och MongoDB konfigurationsproblem med team name casing. Löste allt. Skillnaden mellan ett lokalt kluster och GKE är tydlig när man väl är där.',
    milestones: ['GKE-deploy', 'HTTPS', 'Permissions-felsökning', 'Produktion'],
    award: null,
    intensity: 0.7,
  },
  {
    id: 7,
    title: 'Terraform och IaC',
    text: 'Satte upp initial Terraform-projektstruktur och började konvertera vecka 6:s YAML-setup till HCL. Förvirrande i början, terraform state list var tom och kubectl matchade inte förväntningarna. Skillnaden mellan plan och apply satt inte direkt, men det är en av de saker som fastnar när man gjort fel en gång.',
    milestones: ['Terraform init/plan/apply', 'HCL-syntax', 'YAML→HCL', 'State-hantering'],
    award: null,
    intensity: 0.78,
  },
  {
    id: 8,
    title: 'Intensivaste veckan',
    text: 'Lab 1 och Lab 2 klara samtidigt som hela Kubernetes-infrastrukturen migrerades till Terraform med GCS remote state och moduler. ~150 rader repetitiv kod reducerades till ~40. State-konflikter efter partial apply krävde manuell terraform state rm och import. 4 submissions den här veckan.',
    milestones: ['Lab 1 klar', 'Lab 2 klar', 'Terraform-moduler', 'SBOM', 'Cosign', 'OPA Gatekeeper'],
    award: null,
    intensity: 0.88,
  },
  {
    id: 9,
    title: 'Monitoring och Observability',
    text: 'Operation BLACKOUT. Fick en produktionsmiljö som var sönder och inga applikationsloggar. Identifierade fyra problem via Grafana och PromQL: HTTP 500 i inventory och order-service, P99-latens på 9.81s i report-generator, och en minnesläcka i payment-service med CrashLoopBackOff. Fatta beslut med ofullständig information, det är det observability tränar.',
    milestones: ['Grafana', 'PromQL', 'Incident-identifiering', 'Post-mortem'],
    award: null,
    intensity: 0.94,
  },
  {
    id: 10,
    title: 'Säkerhetsanalys och attackkedjor',
    text: 'Operation Lockdown. Analyserade en applikation som angripare. Command injection till RCE, Kubernetes token läcka, exponerade secrets, session forgery via läckt SECRET_KEY, GCP token via metadata service. Hittade SECRET_KEY via curl och byggde en session forgery till admin-åtkomst, utanför vad uppgiften krävde.',
    milestones: ['Penetration testing', 'Attack chain', 'Session forgery', 'Extra cred'],
    award: null,
    intensity: 1.0,
  },
]

// ── Git-graph: which lane each week is in ─────────────────────────────────
// col 0 = left lane, col 1 = right lane
const LANE = [0, 1, 1, 0, 0, 1, 1, 0, 0, 0]

// Fake short hashes for visual flavour
const HASHES = ['a3f01', 'b12c4', 'c7e9d', 'd9a22', 'e0456', 'f5678', 'g8831', 'h3172', 'i7291', 'j9999']

// ── Colour helpers ─────────────────────────────────────────────────────────
function intensityToColor(intensity) {
  const r0 = 0x2d, g0 = 0x37, b0 = 0x48
  const r1 = 0x10, g1 = 0xb9, b1 = 0x81
  const r = Math.round(r0 + (r1 - r0) * intensity)
  const g = Math.round(g0 + (g1 - g0) * intensity)
  const b = Math.round(b0 + (b1 - b0) * intensity)
  return `rgb(${r},${g},${b})`
}

// ── Desktop git-graph ──────────────────────────────────────────────────────
// Each node row has a fixed height; the SVG branch lines are drawn using those
// fixed offsets so they stay aligned regardless of expand panels below.
const ROW_H = 84

function DesktopTimeline({ activeWeek, setActiveWeek }) {
  // SVG only covers the node rows (ROW_H * weeks), drawn behind everything.
  // Expand panels push content down but don't affect the SVG layer.
  const svgH = weeks.length * ROW_H

  // Click hint: visible for 3s on first render, then fades out
  const [showHint, setShowHint] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative">
      {/* SVG branch lines — fixed height, pointer-events-none, behind nodes */}
      <svg
        aria-hidden="true"
        className="absolute top-0 left-0 pointer-events-none w-full"
        height={svgH}
        style={{ zIndex: 0 }}
      >
        {weeks.slice(0, -1).map((week, i) => {
          const fromLane = LANE[i]
          const toLane = LANE[i + 1]
          const color = intensityToColor(week.intensity)
          const op = 0.22 + week.intensity * 0.38
          const x1n = fromLane === 0 ? 36 : 64
          const x2n = toLane === 0 ? 36 : 64
          const y1 = i * ROW_H + ROW_H / 2
          const y2 = (i + 1) * ROW_H + ROW_H / 2
          const my = (y1 + y2) / 2

          if (fromLane === toLane) {
            return (
              <motion.line
                key={i}
                x1={`${x1n}%`} y1={y1} x2={`${x2n}%`} y2={y2}
                stroke={color} strokeOpacity={op} strokeWidth="1.5" strokeDasharray="5 4"
                initial={{ opacity: 0 }}
                animate={{ opacity: op }}
                transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
              />
            )
          }
          const d = `M ${x1n}% ${y1} C ${x1n}% ${my}, ${x2n}% ${my}, ${x2n}% ${y2}`
          return (
            <motion.path
              key={i}
              d={d}
              stroke={color} strokeOpacity={op} strokeWidth="1.5" fill="none" strokeDasharray="5 4"
              initial={{ opacity: 0 }}
              animate={{ opacity: op }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.07 }}
            />
          )
        })}
      </svg>

      {/* Click hint — fades after 3 seconds */}
      <AnimatePresence>
        {showHint && (
          <motion.p
            className="absolute font-mono text-sm text-[var(--text-muted)] pointer-events-none select-none"
            style={{ bottom: -28, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', zIndex: 2 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            Klicka på en vecka för att expandera
          </motion.p>
        )}
      </AnimatePresence>

      {/* Node rows — flow layout so expand panels push content down */}
      <div className="relative" style={{ zIndex: 1 }}>
        {weeks.map((week, i) => {
          const lane = LANE[i]
          const isLeft = lane === 0
          const color = intensityToColor(week.intensity)
          const isActive = activeWeek === week.id
          const textOpacity = 0.3 + week.intensity * 0.7

          return (
            <div key={week.id}>
              {/* Fixed-height node row */}
              <div className="relative flex items-center" style={{ height: ROW_H }}>
                {/* Fake commit hash */}
                <motion.span
                  className="absolute font-mono text-[10px] select-none pointer-events-none"
                  style={{
                    left: isLeft ? '2%' : undefined,
                    right: isLeft ? undefined : '2%',
                    color,
                    opacity: 0.18 + week.intensity * 0.2,
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.18 + week.intensity * 0.2 }}
                  transition={{ delay: 0.35 + i * 0.07 }}
                >
                  {HASHES[i]}
                </motion.span>

                {/* Node dot */}
                <motion.button
                  onClick={() => setActiveWeek(isActive ? null : week.id)}
                  aria-expanded={isActive}
                  aria-label={`Vecka ${week.id}: ${week.title}`}
                  className="absolute rounded-full flex items-center justify-center font-mono text-base font-semibold border-2 cursor-pointer select-none transition-all duration-300"
                  style={{
                    left: isLeft ? 'calc(36% - 20px)' : undefined,
                    right: isLeft ? undefined : 'calc(36% - 20px)',
                    width: 40,
                    height: 40,
                    borderColor: color + (isActive ? 'ff' : '70'),
                    background: isActive ? color + '22' : 'var(--bg-card)',
                    color,
                    boxShadow: isActive ? `0 0 0 3px ${color}35, 0 0 18px ${color}55` : 'none',
                  }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.05 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ scale: 1.08 }}
                >
                  {week.id}
                  {week.award && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center">
                      <Star size={8} weight="fill" color="#000" />
                    </span>
                  )}
                </motion.button>

                {/* Label */}
                <motion.button
                  onClick={() => setActiveWeek(isActive ? null : week.id)}
                  className="absolute group text-left cursor-pointer rounded-lg px-2 py-1 transition-all duration-300 hover:bg-white/5"
                  style={{
                    left: isLeft ? 'calc(36% + 28px)' : undefined,
                    right: isLeft ? undefined : 'calc(36% + 28px)',
                    maxWidth: '48%',
                  }}
                  initial={{ opacity: 0, x: isLeft ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
                >
                  <span className="block font-mono text-xs md:text-sm uppercase tracking-wide mb-0.5" style={{ color, opacity: 0.85 }}>
                    vecka {week.id}
                  </span>
                  <span
                    className="flex items-center gap-2 text-base md:text-lg font-semibold leading-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-300"
                    style={{ opacity: textOpacity }}
                  >
                    {week.title}
                    <motion.span
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className={`text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300 flex-shrink-0${i === 0 && !activeWeek ? ' animate-pulse' : ''}`}
                    >
                      <CaretDown size={18} weight="bold" />
                    </motion.span>
                  </span>
                </motion.button>
              </div>

              {/* Inline expand panel — accordion, directly under this node row */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key={`panel-${week.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div
                      className="relative mb-4 rounded-xl border bg-[var(--bg-surface)] p-4 md:p-5 overflow-hidden"
                      style={{
                        borderColor: color + '60',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                        maxWidth: 480,
                      }}
                    >
                      <div
                        className="absolute left-0 top-0 bottom-0 w-[3px]"
                        style={{ background: color }}
                      />
                      <div className="pl-4">
                        <div className="flex items-center gap-2 flex-wrap mb-3">
                          <span
                            className="font-mono text-xs font-semibold px-2 py-0.5 rounded"
                            style={{ color, background: color + '18' }}
                          >
                            V{week.id}
                          </span>
                          {week.award && (
                            <span className="flex items-center gap-1.5 font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                              <Star size={10} weight="fill" />
                              {week.award}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{week.title}</h3>
                        <p className="text-sm md:text-base leading-relaxed text-gray-300">{week.text}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {week.milestones.map((m) => (
                            <span
                              key={m}
                              className="font-mono text-xs px-2 py-0.5 rounded border"
                              style={{ color, borderColor: color + '40', background: color + '0d' }}
                            >
                              {m}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Mobile vertical timeline ───────────────────────────────────────────────
function MobileTimeline({ activeWeek, setActiveWeek }) {
  return (
    <div className="flex flex-col">
      {weeks.map((week, i) => {
        const color = intensityToColor(week.intensity)
        const isActive = activeWeek === week.id

        return (
          <motion.div
            key={week.id}
            className="relative pl-12"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.04 + i * 0.05 }}
          >
            {/* Connector line to next */}
            {i < weeks.length - 1 && (
              <div
                className="absolute left-[22px] top-[44px] w-0.5"
                style={{
                  height: 'calc(100% - 0px)',
                  background: `linear-gradient(to bottom, ${color}55, ${intensityToColor(weeks[i + 1].intensity)}35)`,
                }}
              />
            )}

            {/* Dot */}
            <div
              className="absolute left-2 top-3 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-semibold border-2"
              style={{
                borderColor: color + (isActive ? 'ff' : '70'),
                background: isActive ? color + '22' : 'var(--bg-card)',
                color,
                boxShadow: isActive ? `0 0 10px ${color}50` : 'none',
              }}
            >
              {week.id}
              {week.award && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center">
                  <Star size={8} weight="fill" color="#000" />
                </span>
              )}
            </div>

            <button
              onClick={() => setActiveWeek(isActive ? null : week.id)}
              className="w-full text-left pt-3 pb-2 pr-2 cursor-pointer rounded-lg transition-all duration-300 hover:bg-white/5"
            >
              <span className="font-mono text-xs md:text-sm uppercase tracking-wide block mb-0.5" style={{ color, opacity: 0.85 }}>
                vecka {week.id}
              </span>
              <span className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)] leading-tight">
                {week.title}
                <motion.span
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[var(--text-muted)] flex-shrink-0"
                >
                  <CaretDown size={16} weight="bold" />
                </motion.span>
              </span>
            </button>

            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-5 pr-2">
                    {week.award && (
                      <div className="mb-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                          <Star size={10} weight="fill" />
                          {week.award}
                        </span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-gray-300">{week.text}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {week.milestones.map((m) => (
                        <span
                          key={m}
                          className="font-mono text-xs px-2 py-0.5 rounded border"
                          style={{ color, borderColor: color + '40', background: color + '0d' }}
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </div>
  )
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function Journey() {
  const [activeWeek, setActiveWeek] = useState(null)

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 md:px-12 py-16">
        {/* Header */}
        <SectionReveal>
          <div className="mb-10">
            <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
              // git log --oneline --graph
            </p>
            <h1 className="text-4xl font-semibold text-[var(--text-primary)] tracking-tight md:text-5xl">
              Min resa
            </h1>
            <p className="mt-3 text-gray-400 text-base md:text-lg">
              10 veckor i kronologisk ordning
            </p>
          </div>
        </SectionReveal>

        {/* Legend */}
        <SectionReveal>
          <div className="mb-8 flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-sm md:text-base text-[var(--text-muted)] font-mono">
              <div
                className="w-10 h-px"
                style={{
                  background: `linear-gradient(to right, ${intensityToColor(0.2)}, ${intensityToColor(1)})`,
                }}
              />
              tidig → sen
            </div>
            <div className="flex items-center gap-1.5 text-sm md:text-base text-[var(--text-muted)] font-mono">
              <div className="w-4 h-4 rounded-full bg-amber-400 flex items-center justify-center">
                <Star size={8} weight="fill" color="#000" />
              </div>
              individuell utmärkelse
            </div>
            <div className="flex items-center gap-1.5 text-sm md:text-base text-[var(--text-muted)] font-mono">
              <div className="w-5 border-t border-dashed" style={{ borderColor: '#10b98155' }} />
              kunskaps-branch
            </div>
          </div>
        </SectionReveal>

        {/* Desktop timeline */}
        <div className="hidden md:block">
          <DesktopTimeline activeWeek={activeWeek} setActiveWeek={setActiveWeek} />
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden">
          <MobileTimeline activeWeek={activeWeek} setActiveWeek={setActiveWeek} />
        </div>

        {/* End marker */}
        <SectionReveal>
          <div className="mt-16 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-[var(--accent)]/50 to-transparent" />
            <span className="font-mono text-xs text-[var(--accent)] opacity-60">
              HEAD — Reflektion
            </span>
          </div>
        </SectionReveal>
      </div>
    </PageTransition>
  )
}
