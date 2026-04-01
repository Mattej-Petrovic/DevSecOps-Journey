import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star } from '@phosphor-icons/react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

// ── Week data ──────────────────────────────────────────────────────────────
const weeks = [
  {
    id: 1,
    title: 'Grunden läggs',
    text: 'Första veckan handlade om att komma igång med grunderna — Git, GitHub, och vad DevSecOps faktiskt innebär. Vi satte upp vår utvecklingsmiljö, lärde oss grundläggande Git-kommandon och skapade vår första repository-struktur som team.',
    milestones: ['Git & GitHub basics', 'DevSecOps-intro', 'Team setup'],
    award: null,
    intensity: 0.25,
  },
  {
    id: 2,
    title: 'Containers och Docker',
    text: 'Kollat och lärt mig mer om Docker. Tittat på material inför nästa vecka och fortsatt bygga på min app. Första riktiga kontakten med containers och hur de fungerar under huven.',
    milestones: ['Docker basics', 'Dockerfile-skrivning', 'Första container'],
    award: null,
    intensity: 0.35,
  },
  {
    id: 3,
    title: 'Docker Compose och orkestrering',
    text: 'Följde instruktioner i workshopen, lärde mig om health checks, mongosh-kommandon, access till en databas och hur de fungerar mer på djupet. Felsökning av kommandon som inte fungerade — ingen riktig blocker, men det krävde tålamod.',
    milestones: ['Docker Compose', 'Health checks', 'MongoDB', 'Multi-container apps'],
    award: null,
    intensity: 0.45,
  },
  {
    id: 4,
    title: 'CI/CD och Hackathon',
    text: 'Veckan handlade om att automatisera — GitHub Actions, CI/CD-pipelines och säkerhetsskanning med Trivy. Vi lärde oss bygga pipelines som testar, bygger och scannar kod automatiskt. Första gången jag såg hur security gates fungerar i praktiken.',
    milestones: ['GitHub Actions', 'Trivy-scanning', 'Security gates', 'CI/CD-pipeline'],
    award: null,
    intensity: 0.52,
  },
  {
    id: 5,
    title: 'Kubernetes',
    text: 'Deployade appen på ett lokalt Kind-kluster i namespace m4k-pipeline via manifests. Backend och frontend körde med 2 repliker vardera, hälsoprober och resource requests/limits på plats. Demonstrerade skalning och rolling update. HPA visade cpu: unknown eftersom metrics saknas i lokala klustret — bra lektion om skillnaden mellan dev och produktion.',
    milestones: ['Kind-kluster', 'Deployments', 'Health probes', 'Rolling updates'],
    award: 'Rolling Update Expert',
    intensity: 0.62,
  },
  {
    id: 6,
    title: 'Produktion i GKE',
    text: 'Vi klarade alla steg för Week 6 production deployment — alla services uppe och sidan publikt nåbar med HTTPS. Stötte på permissions-problem tidigt och MongoDB-konfigurationsproblem med team name casing, men löste allt.',
    milestones: ['GKE-deploy', 'HTTPS', 'Production Kubernetes', 'Felsökning av permissions'],
    award: null,
    intensity: 0.7,
  },
  {
    id: 7,
    title: 'Terraform och Infrastructure as Code',
    text: 'Satte upp initial Terraform-projektstruktur med main.tf och variables.tf. Började konvertera vecka 6:s YAML-setup till Terraform HCL. Förvirrande i början — terraform state list var tom och kubectl matchade inte förväntningarna. Skillnaden mellan plan och apply tog tid att förstå ordentligt.',
    milestones: ['Terraform init/plan/apply', 'HCL-syntax', 'YAML→Terraform-konvertering'],
    award: null,
    intensity: 0.78,
  },
  {
    id: 8,
    title: 'Container Security och Härdning',
    text: 'Intensivaste veckan. Migrerade hela Kubernetes-infrastrukturen till Terraform med GCS remote state och moduler. Samtidigt gjorde jag Lab 1 (Terraform + GCP) och Lab 2 (Container Security). Härdade Docker-images, körde Trivy-scans, genererade SBOM, deployade OPA Gatekeeper-policies och signerade images med Cosign.',
    milestones: ['Lab 1 klar', 'Lab 2 klar', 'Trivy scanning', 'SBOM', 'OPA Gatekeeper', 'Cosign', 'Terraform-moduler'],
    award: null,
    intensity: 0.88,
  },
  {
    id: 9,
    title: 'Monitoring och Observability',
    text: 'BLACKOUT-labben — identifierade och dokumenterade fyra problem i produktionsmiljön via Grafana och PromQL. Inventory-service med HTTP 500, order-service med samma felmönster, report-generator med extrem latens, och payment-service med minnesläcka och CrashLoopBackOff. Mycket nytt att ta in på en gång.',
    milestones: ['Grafana', 'PromQL', 'Post-mortem-skrivning', 'Incident-identifiering'],
    award: null,
    intensity: 0.94,
  },
  {
    id: 10,
    title: 'Säkerhetsanalys och Attack Chains',
    text: 'Operation Lockdown — analyserade en applikation och identifierade sårbarheter som tillsammans möjliggör full kompromettering. Command injection till RCE, Kubernetes token-läcka, exponerade secrets i klartext, session forgery via debug-endpoint, och GCP token via metadata service. Hela attack chain dokumenterad.',
    milestones: ['Penetration testing', 'Attack chain-analys', 'CVE-identifiering', 'Security assessment'],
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
const ROW_H = 88

function DesktopTimeline({ activeWeek, setActiveWeek }) {
  // SVG only covers the node rows (ROW_H * weeks), drawn behind everything.
  // Expand panels push content down but don't affect the SVG layer.
  const svgH = weeks.length * ROW_H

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
                  className="absolute font-mono text-[9px] select-none pointer-events-none"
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
                  className="absolute rounded-full flex items-center justify-center font-mono text-xs font-semibold border cursor-pointer select-none"
                  style={{
                    left: isLeft ? 'calc(36% - 18px)' : undefined,
                    right: isLeft ? undefined : 'calc(36% - 18px)',
                    width: 36,
                    height: 36,
                    borderColor: color + (isActive ? 'ff' : '70'),
                    background: isActive ? color + '22' : 'var(--bg-card)',
                    color,
                    boxShadow: isActive ? `0 0 0 3px ${color}35, 0 0 14px ${color}55` : 'none',
                    transition: 'box-shadow 0.2s, background 0.2s, border-color 0.2s',
                  }}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.05 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  {week.id}
                  {week.award && (
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-400 flex items-center justify-center">
                      <Star size={7} weight="fill" color="#000" />
                    </span>
                  )}
                </motion.button>

                {/* Label */}
                <motion.button
                  onClick={() => setActiveWeek(isActive ? null : week.id)}
                  className="absolute group text-left"
                  style={{
                    left: isLeft ? 'calc(36% + 26px)' : undefined,
                    right: isLeft ? undefined : 'calc(36% + 26px)',
                    maxWidth: '38%',
                  }}
                  initial={{ opacity: 0, x: isLeft ? -10 : 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
                >
                  <span className="block font-mono text-[9px] mb-0.5" style={{ color, opacity: 0.75 }}>
                    vecka {week.id}
                  </span>
                  <span
                    className="block text-sm font-semibold leading-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors"
                    style={{ opacity: textOpacity }}
                  >
                    {week.title}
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
                      className="relative mx-auto mb-3 rounded-xl border bg-[var(--bg-surface)] p-5 overflow-hidden"
                      style={{
                        borderColor: color + '50',
                        marginLeft: isLeft ? 'calc(36% - 18px)' : undefined,
                        marginRight: isLeft ? undefined : 'calc(36% - 18px)',
                        maxWidth: '56%',
                      }}
                    >
                      <div
                        className="absolute left-0 top-0 bottom-0 w-0.5"
                        style={{ background: color }}
                      />
                      <div className="pl-3">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
                          <span
                            className="font-mono text-xs font-semibold px-2 py-0.5 rounded"
                            style={{ color, background: color + '18' }}
                          >
                            V{week.id}
                          </span>
                          {week.award && (
                            <span className="flex items-center gap-1 font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                              <Star size={9} weight="fill" />
                              {week.award}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">{week.title}</h3>
                        <p className="text-xs leading-relaxed text-[var(--text-muted)]">{week.text}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {week.milestones.map((m) => (
                            <span
                              key={m}
                              className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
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
            className="relative pl-10"
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.04 + i * 0.05 }}
          >
            {/* Connector line to next */}
            {i < weeks.length - 1 && (
              <div
                className="absolute left-[18px] top-[36px] w-px"
                style={{
                  height: 'calc(100% - 0px)',
                  background: `linear-gradient(to bottom, ${color}55, ${intensityToColor(weeks[i + 1].intensity)}35)`,
                }}
              />
            )}

            {/* Dot */}
            <div
              className="absolute left-3 top-4 w-6 h-6 rounded-full flex items-center justify-center font-mono text-[10px] font-semibold border"
              style={{
                borderColor: color + (isActive ? 'ff' : '70'),
                background: isActive ? color + '22' : 'var(--bg-card)',
                color,
                boxShadow: isActive ? `0 0 8px ${color}50` : 'none',
              }}
            >
              {week.id}
              {week.award && (
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-amber-400 flex items-center justify-center">
                  <Star size={6} weight="fill" color="#000" />
                </span>
              )}
            </div>

            <button
              onClick={() => setActiveWeek(isActive ? null : week.id)}
              className="w-full text-left pt-3 pb-2 pr-2"
            >
              <span className="font-mono text-[9px] block mb-0.5" style={{ color, opacity: 0.8 }}>
                vecka {week.id}
              </span>
              <span className="text-sm font-semibold text-[var(--text-primary)] leading-tight">
                {week.title}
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
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">
                          <Star size={9} weight="fill" />
                          {week.award}
                        </span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed text-[var(--text-muted)]">{week.text}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {week.milestones.map((m) => (
                        <span
                          key={m}
                          className="font-mono text-[10px] px-1.5 py-0.5 rounded border"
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
      <div className="mx-auto max-w-[900px] px-6 md:px-12 py-16">
        {/* Header */}
        <SectionReveal>
          <div className="mb-12">
            <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
              // git log --oneline --graph
            </p>
            <h1 className="text-4xl font-semibold text-[var(--text-primary)] tracking-tight md:text-5xl">
              Min resa
            </h1>
            <p className="mt-3 text-[var(--text-muted)] text-lg">
              10 veckor i kronologisk ordning
            </p>
          </div>
        </SectionReveal>

        {/* Legend */}
        <SectionReveal>
          <div className="mb-10 flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] font-mono">
              <div
                className="w-10 h-px"
                style={{
                  background: `linear-gradient(to right, ${intensityToColor(0.2)}, ${intensityToColor(1)})`,
                }}
              />
              tidig → sen
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono">
              <div className="w-3.5 h-3.5 rounded-full bg-amber-400 flex items-center justify-center">
                <Star size={7} weight="fill" color="#000" />
              </div>
              individuell utmärkelse
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-muted)] font-mono">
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
