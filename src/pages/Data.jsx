import { useEffect, useRef, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

// ── Count-up hook (same pattern as Home.jsx) ───────────────────────────────
function useCountUp(target, duration = 1400) {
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

// ── Hero stat card ─────────────────────────────────────────────────────────
function HeroStat({ value, suffix = '', label, sub, isText = false }) {
  const { count, ref } = useCountUp(isText ? 0 : value)

  return (
    <div
      ref={ref}
      className="relative rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm p-5"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50 rounded-t-xl" />
      <div className="font-mono text-3xl font-semibold text-[var(--accent)] tabular-nums">
        {isText ? value : count}
        {!isText && suffix}
      </div>
      <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{label}</div>
      {sub && <div className="mt-0.5 text-xs text-[var(--text-muted)]">{sub}</div>}
    </div>
  )
}

// ── Recharts dark tooltip ──────────────────────────────────────────────────
function DarkTooltip({ active, payload, label, unit = '' }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-white/10 bg-[#0a0e14] px-3 py-2 text-xs font-mono shadow-xl">
      <p className="text-[var(--text-muted)] mb-1">{label}</p>
      <p className="text-[var(--accent)] font-semibold">
        {payload[0].value}
        {unit}
      </p>
    </div>
  )
}

// ── Severity badge ─────────────────────────────────────────────────────────
function SevBadge({ level }) {
  const colors = {
    CRITICAL: 'bg-red-500/15 text-red-400 border-red-500/30',
    HIGH: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    MEDIUM: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  }
  return (
    <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded border ${colors[level] ?? ''}`}>
      {level}
    </span>
  )
}

// ── Data ───────────────────────────────────────────────────────────────────
const attendanceData = [
  { week: 'V1', days: 4 },
  { week: 'V2', days: 3 },
  { week: 'V3', days: 3 },
  { week: 'V4', days: 3 },
  { week: 'V5', days: 3 },
  { week: 'V6', days: 3 },
  { week: 'V7', days: 2 },
  { week: 'V8', days: 4 },
  { week: 'V9', days: 4 },
  { week: 'V10', days: 3 },
]

const submissionsData = [
  { week: 'V1', count: 0 },
  { week: 'V2', count: 2 },
  { week: 'V3', count: 1 },
  { week: 'V4', count: 0 },
  { week: 'V5', count: 1 },
  { week: 'V6', count: 1 },
  { week: 'V7', count: 1 },
  { week: 'V8', count: 4 },
  { week: 'V9', count: 1 },
  { week: 'V10', count: 1 },
]

const trivyAfter = [
  { pkg: 'libc-bin / libc6', cve: 'CVE-2026-0861', severity: 'HIGH', desc: 'glibc integer overflow' },
  { pkg: 'libsqlite3-0', cve: 'CVE-2025-7458', severity: 'CRITICAL', desc: 'SQLite integer overflow' },
  { pkg: 'zlib1g', cve: 'CVE-2023-45853', severity: 'CRITICAL', desc: 'heap buffer overflow (will_not_fix)' },
]

const EMERALD = '#10b981'
const GRID_COLOR = 'rgba(255,255,255,0.05)'
const AXIS_COLOR = '#64748b'

// ── Main ───────────────────────────────────────────────────────────────────
export default function Data() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 py-16">

        {/* ── HEADER ── */}
        <SectionReveal>
          <div className="mb-12">
            <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
              // dashboard
            </p>
            <h1 className="text-5xl font-semibold text-[var(--text-primary)] tracking-tight md:text-6xl">
              Data & Statistik
            </h1>
            <p className="mt-3 text-[var(--text-muted)] text-base md:text-lg">
              Min data från 10 veckor
            </p>
          </div>
        </SectionReveal>

        {/* ── HERO STATS ── */}
        <SectionReveal>
          <section className="mb-12">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">
              // nyckeltal
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <HeroStat value={97} suffix="%" label="Närvaro" sub="31 av 35 dagar" />
              <HeroStat value={12} label="Submissions" sub="individuella inlämningar" />
              <HeroStat value={2} label="Labbar" sub="12/12 steg godkända" />
              <HeroStat value={2} label="Support tickets" sub="båda lösta" />
            </div>
          </section>
        </SectionReveal>

        {/* ── TRIVY BEFORE / AFTER ── */}
        <SectionReveal>
          <section className="mb-12">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">
              // trivy scan — before & after
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              {/* Before */}
              <div className="relative rounded-xl border border-red-500/20 bg-black/30 backdrop-blur-sm p-6 overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-40 rounded-t-xl" />
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-red-500/60 rounded-l-xl" />
                <div className="pl-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                      BEFORE
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">sårbar image</span>
                  </div>
                  <div className="font-mono text-xs text-[var(--text-muted)] mb-1">image</div>
                  <div className="font-mono text-sm text-[var(--text-primary)] mb-4">
                    python:3.8 + Flask 1.0
                  </div>
                  <div className="font-mono text-4xl font-semibold text-red-400 tabular-nums mb-1">
                    1486
                  </div>
                  <div className="text-sm text-[var(--text-muted)]">
                    sårbarheter — 1300 HIGH, 181 CRITICAL (OS) + 5 HIGH (python)
                  </div>
                </div>
              </div>

              {/* After */}
              <div className="relative rounded-xl border border-[var(--accent)]/20 bg-black/30 backdrop-blur-sm p-6 overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-40 rounded-t-xl" />
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[var(--accent)]/60 rounded-l-xl" />
                <div className="pl-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/20">
                      AFTER
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">härdad image</span>
                  </div>
                  <div className="font-mono text-xs text-[var(--text-muted)] mb-1">image</div>
                  <div className="font-mono text-sm text-[var(--text-primary)] mb-4">
                    python:3.12-slim-bookworm + Flask 3.0.0
                  </div>
                  <div className="font-mono text-4xl font-semibold text-[var(--accent)] tabular-nums mb-1">
                    4
                  </div>
                  <div className="text-sm text-[var(--text-muted)] mb-4">
                    sårbarheter — 2 CRITICAL, 2 HIGH
                  </div>
                  <div className="space-y-2">
                    {trivyAfter.map((v) => (
                      <div key={v.cve} className="flex items-start gap-2 text-xs">
                        <SevBadge level={v.severity} />
                        <div>
                          <span className="font-mono text-[var(--text-primary)]">{v.pkg}</span>
                          <span className="text-[var(--text-muted)]"> — {v.cve} — {v.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Explanation */}
            <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
              Härdningen bestod av: nyare basimage (slim-variant), non-root user, pinnade beroenden, borttagen pip-cache och healthcheck. De kvarvarande 4 sårbarheterna ligger i OS-paket utan tillgänglig fix.
            </p>
          </section>
        </SectionReveal>

        {/* ── ATTENDANCE CHART ── */}
        <SectionReveal>
          <section className="mb-12">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">
              // närvaro per vecka
            </p>
            <div className="rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                <h2 className="text-base font-semibold text-[var(--text-primary)]">Närvaro</h2>
                <span className="font-mono text-xs text-[var(--text-muted)]">dagar/vecka · V1–V10</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={attendanceData} barSize={28} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                  <XAxis
                    dataKey="week"
                    tick={{ fill: AXIS_COLOR, fontSize: 11, fontFamily: 'Geist Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 5]}
                    ticks={[0, 1, 2, 3, 4, 5]}
                    tick={{ fill: AXIS_COLOR, fontSize: 11, fontFamily: 'Geist Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<DarkTooltip unit=" dagar" />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                  <Bar dataKey="days" radius={[4, 4, 0, 0]}>
                    {attendanceData.map((entry) => (
                      <Cell
                        key={entry.week}
                        fill={entry.days === 4 ? EMERALD : entry.days === 2 ? '#64748b' : `${EMERALD}99`}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-[var(--text-muted)] font-mono">
                <span><span style={{ color: EMERALD }}>■</span> Full närvaro (4 dagar)</span>
                <span><span style={{ color: `${EMERALD}99` }}>■</span> Normal (3 dagar)</span>
                <span><span className="text-slate-500">■</span> Reducerad (2 dagar) — V7 en excused</span>
                <span className="text-[var(--text-muted)]">V1, V8, V9: sen ankomst (3 totalt)</span>
              </div>
            </div>
          </section>
        </SectionReveal>

        {/* ── SUBMISSIONS CHART ── */}
        <SectionReveal>
          <section className="mb-12">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-6">
              // submissions per vecka
            </p>
            <div className="rounded-xl border border-white/5 bg-black/30 backdrop-blur-sm p-6">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
                <h2 className="text-base font-semibold text-[var(--text-primary)]">Submissions</h2>
                <span className="font-mono text-xs text-[var(--text-muted)]">totalt 12</span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={submissionsData} barSize={28} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke={GRID_COLOR} />
                  <XAxis
                    dataKey="week"
                    tick={{ fill: AXIS_COLOR, fontSize: 11, fontFamily: 'Geist Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 5]}
                    ticks={[0, 1, 2, 3, 4, 5]}
                    tick={{ fill: AXIS_COLOR, fontSize: 11, fontFamily: 'Geist Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<DarkTooltip unit=" submissions" />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]} minPointSize={2}>
                    {submissionsData.map((entry) => (
                      <Cell
                        key={entry.week}
                        fill={entry.count === 4 ? EMERALD : entry.count === 0 ? `${EMERALD}22` : `${EMERALD}88`}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <p className="mt-4 text-xs text-[var(--text-muted)] font-mono">
                V8 var intensivast — Lab 1, Lab 2, Terraform-migrering och Docker Security-rapport samma vecka.
              </p>
            </div>
          </section>
        </SectionReveal>

      </div>
    </PageTransition>
  )
}
