import { useState, useEffect, useRef, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Cube,
  Stack,
  ShieldWarning,
  Circuitry,
  GitBranch,
  Fingerprint,
  Gavel,
  Wall,
  ProhibitInset,
  FileText,
  MagnifyingGlass,
  ChartLine,
  ShieldCheck,
  Copy,
  Check,
} from '@phosphor-icons/react'
import PageTransition from '../components/PageTransition'

// ── Tool data ──────────────────────────────────────────────────────────────
const tools = [
  {
    id: 'docker',
    icon: Cube,
    name: 'Docker',
    category: 'Containers',
    desc: 'Bygga och köra container-images. Använde Docker genom hela kursen — från enkel Dockerfile till multi-stage builds med säkerhetshärdning.',
    commands: [
      '$ docker build -t my-app:hardened .',
      '$ docker run -p 5000:5000 my-app:hardened',
      '$ docker images --format "table {{.Repository}}\\t{{.Tag}}\\t{{.Size}}"',
    ],
    security: 'Container-härdning — non-root user, slim basimage, pinnade versioner (Mål 10)',
  },
  {
    id: 'terraform',
    icon: Stack,
    name: 'Terraform CLI',
    category: 'Infrastructure',
    desc: 'Infrastructure as Code mot GCP. Provisionerade VM:ar, nätverk, backup-policies och hanterade state i GCS.',
    commands: [
      '$ terraform init',
      '$ terraform plan',
      '$ terraform apply -auto-approve',
      '$ terraform state list',
      '$ terraform init -migrate-state',
    ],
    security: 'Reproducerbar infrastruktur, state-hantering, IaC-skanning (Mål 10)',
  },
  {
    id: 'trivy',
    icon: ShieldWarning,
    name: 'Trivy',
    category: 'Security',
    desc: 'Sårbarhetsskanner för containers, IaC och dependencies. Kördes både lokalt och i CI/CD-pipeline.',
    commands: [
      '$ trivy image my-app:hardened',
      '$ trivy image --severity HIGH,CRITICAL my-app:hardened',
      '$ trivy fs --scanners vuln,config .',
      '$ trivy sbom --format cyclonedx my-app:hardened > sbom.json',
    ],
    security: 'Sårbarhetsskanning i alla faser — build, deploy, runtime (Mål 10)',
  },
  {
    id: 'kubectl',
    icon: Circuitry,
    name: 'kubectl',
    category: 'Orchestration',
    desc: 'CLI för Kubernetes-kluster. Använde för att deploya, felsöka och verifiera pods, services och deployments.',
    commands: [
      '$ kubectl get pods -n m4k-gang',
      '$ kubectl describe deployment api -n m4k-gang',
      '$ kubectl logs -f <pod-name>',
      '$ kubectl exec -it <pod> -- /bin/sh',
      '$ kubectl apply -f k8s/',
    ],
    security: 'Kluster-hantering, namespace isolation, resursverifiering (Mål 10+11)',
  },
  {
    id: 'github-actions',
    icon: GitBranch,
    name: 'GitHub Actions',
    category: 'CI/CD',
    desc: 'CI/CD-pipeline som körde lint, säkerhetsskanning, validering, plan och apply automatiskt vid varje push.',
    commands: [
      '# Pipeline-steg (från .github/workflows/terraform.yml):',
      'jobs: lint → security (Trivy) → validate → plan → apply',
    ],
    security: 'Automatiserad security scanning, inga manuella deploys till main (Mål 10)',
  },
  {
    id: 'cosign',
    icon: Fingerprint,
    name: 'Cosign',
    category: 'Supply Chain',
    desc: 'Kryptografisk signering av container-images via Sigstore. Bevisar att imagen inte manipulerats efter build.',
    commands: [
      '$ cosign sign --yes mattejpetrovic/my-app:hardened',
      '$ cosign verify mattejpetrovic/my-app:hardened \\',
      '    --certificate-identity-regexp=".*" \\',
      '    --certificate-oidc-issuer-regexp=".*"',
    ],
    security: 'Supply chain integrity — signerad image kan verifieras (Mål 10)',
  },
  {
    id: 'opa',
    icon: Gavel,
    name: 'OPA Gatekeeper',
    category: 'Policy',
    desc: 'Policy-enforcement i Kubernetes. Tre egna policies som blockerar osäkra deploys automatiskt.',
    commands: [
      '$ kubectl apply -f policies/require-labels-template.yaml',
      '$ kubectl apply -f policies/require-team-label.yaml',
      '$ kubectl apply -f policies/block-latest-tag.yaml',
      '$ kubectl apply -f policies/require-resource-limits.yaml',
    ],
    security: 'Admission control — stoppar misstag innan de når klustret (Mål 10)',
  },
  {
    id: 'ufw',
    icon: Wall,
    name: 'ufw',
    category: 'Firewall',
    desc: 'Host-baserad brandvägg på GCP VM. Default deny incoming, bara SSH tillåtet.',
    commands: [
      '$ ufw default deny incoming',
      '$ ufw default allow outgoing',
      '$ ufw allow ssh',
      '$ ufw --force enable',
    ],
    security: 'Minimerad attackyta på VM-nivå (Mål 10)',
  },
  {
    id: 'fail2ban',
    icon: ProhibitInset,
    name: 'fail2ban',
    category: 'IDS',
    desc: 'Övervakar misslyckade inloggningsförsök och bannar IP-adresser automatiskt.',
    commands: [
      '# /etc/fail2ban/jail.local',
      '[sshd]',
      'enabled = true',
      'maxretry = 3',
      'bantime = 3600',
      'findtime = 600',
    ],
    security: 'Skydd mot brute force-attacker mot SSH (Mål 10)',
  },
  {
    id: 'auditd',
    icon: FileText,
    name: 'auditd',
    category: 'Logging',
    desc: 'Linux audit-daemon som loggar systemhändelser. Aktiverades via startup-script på GCP VM.',
    commands: [
      '$ systemctl enable auditd',
      '$ systemctl start auditd',
      '$ ausearch -ts recent',
    ],
    security: 'Audit trail — spåra vad som händer på systemet (Mål 10+11)',
  },
  {
    id: 'lynis',
    icon: MagnifyingGlass,
    name: 'Lynis',
    category: 'Audit',
    desc: 'Security audit-verktyg som körs automatiskt vid VM-uppstart. Genererar en rapport med härdningsförslag.',
    commands: [
      '$ lynis audit system --quiet --no-colors > /var/log/lynis-audit.log',
    ],
    security: 'System-härdning och compliance-verifiering (Mål 10)',
  },
  {
    id: 'grafana',
    icon: ChartLine,
    name: 'Grafana',
    category: 'Monitoring',
    desc: 'Dashboard-verktyg för monitoring. Använde under BLACKOUT-labben för att identifiera problem i produktionsmiljön.',
    commands: [
      '# PromQL-queries vi körde:',
      'rate(http_requests_total{status="500"}[5m])',
      'histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m]))',
      'container_memory_usage_bytes{namespace="observe-lab"}',
    ],
    security: 'Observability — upptäcka och diagnostisera incidenter (Mål 11)',
  },
]

// ── Category styles ────────────────────────────────────────────────────────
const categoryStyles = {
  Security:       { pill: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-400' },
  Infrastructure: { pill: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',         dot: 'bg-cyan-400' },
  Containers:     { pill: 'bg-sky-500/10 text-sky-400 border-sky-500/20',             dot: 'bg-sky-400' },
  Orchestration:  { pill: 'bg-slate-500/10 text-slate-300 border-slate-500/20',       dot: 'bg-slate-400' },
  'CI/CD':        { pill: 'bg-amber-500/10 text-amber-400 border-amber-500/20',       dot: 'bg-amber-400' },
  'Supply Chain': { pill: 'bg-teal-500/10 text-teal-400 border-teal-500/20',          dot: 'bg-teal-400' },
  Policy:         { pill: 'bg-orange-500/10 text-orange-400 border-orange-500/20',    dot: 'bg-orange-400' },
  Firewall:       { pill: 'bg-rose-500/10 text-rose-400 border-rose-500/20',          dot: 'bg-rose-400' },
  IDS:            { pill: 'bg-rose-500/10 text-rose-300 border-rose-500/20',          dot: 'bg-rose-300' },
  Logging:        { pill: 'bg-slate-500/10 text-slate-400 border-slate-400/20',       dot: 'bg-slate-400' },
  Audit:          { pill: 'bg-slate-500/10 text-slate-400 border-slate-400/20',       dot: 'bg-slate-400' },
  Monitoring:     { pill: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',    dot: 'bg-yellow-400' },
}

// ── Terminal animation sequence ────────────────────────────────────────────
const SEQUENCE = [
  { type: 'cmd',    text: 'whoami' },
  { type: 'output', text: 'mattej' },
  { type: 'cmd',    text: 'cat ~/.devtools | wc -l' },
  { type: 'output', text: '12 verktyg' },
  { type: 'cmd',    text: 'uptime' },
  { type: 'output', text: '10 veckor | 97% närvaro | 0 missade deadlines' },
  { type: 'cmd',    text: 'git log --oneline | head -5' },
  { type: 'output', text: 'a3f2c1b feat: härda Docker image, 1486 → 4 sårbarheter\n9d1e4a0 feat: GKE deploy, prod live med HTTPS\n7c2b3f1 feat: Terraform IaC + DR-plan, europe-west4\n4a9d2e8 feat: Rolling update zero-downtime — V5\n2f1c8b3 fix: HPA metrics-server observation flaggad' },
  { type: 'cmd',    text: 'sudo cat /etc/achievements' },
  { type: 'output', text: '[✓] Rolling Update Expert\n[✓] Quotad i kurssammanfattning\n[✓] Session forgery — utanför scope' },
  { type: 'cmd',    text: 'cat /etc/motd' },
  {
    type: 'output',
    text: '═══════════════════════════════════════\n  Välj ett verktyg nedan för att se\n  kommandon och säkerhetskontext\n═══════════════════════════════════════',
  },
]

const TYPING_SPEED = 38   // ms per char
const CMD_OUTPUT_PAUSE = 500   // ms after cmd before output appears
const OUTPUT_NEXT_PAUSE = 900  // ms after output before next cmd

// ── Terminal emulator component ────────────────────────────────────────────
function TerminalEmulator() {
  // lines: array of { type: 'cmd'|'output'|'typing', text: string }
  const [lines, setLines] = useState([])
  const [done, setDone] = useState(false)
  const [key, setKey] = useState(0) // increment to replay
  const termRef = useRef(null)
  const animRef = useRef(null) // holds cleanup for current animation
  const inViewRef = useRef(false)
  const containerRef = useRef(null)

  const runAnimation = useCallback(() => {
    // Clear any running animation
    if (animRef.current) animRef.current()
    setLines([])
    setDone(false)

    let cancelled = false
    animRef.current = () => { cancelled = true }

    async function sleep(ms) {
      return new Promise((res) => {
        const t = setTimeout(res, ms)
        animRef.current = () => { cancelled = true; clearTimeout(t) }
      })
    }

    async function typeCmd(text) {
      // Add an empty typing line
      setLines((prev) => [...prev, { type: 'typing', text: '' }])
      for (let i = 1; i <= text.length; i++) {
        if (cancelled) return
        await sleep(TYPING_SPEED)
        if (cancelled) return
        setLines((prev) => {
          const next = [...prev]
          next[next.length - 1] = { type: 'typing', text: text.slice(0, i) }
          return next
        })
      }
      // Finalize as cmd
      if (!cancelled) {
        setLines((prev) => {
          const next = [...prev]
          next[next.length - 1] = { type: 'cmd', text }
          return next
        })
      }
    }

    async function showOutput(text) {
      if (cancelled) return
      await sleep(CMD_OUTPUT_PAUSE)
      if (cancelled) return
      setLines((prev) => [...prev, { type: 'output', text }])
    }

    ;(async () => {
      await sleep(400)
      for (let i = 0; i < SEQUENCE.length; i++) {
        if (cancelled) return
        const item = SEQUENCE[i]
        if (item.type === 'cmd') {
          await typeCmd(item.text)
        } else {
          await showOutput(item.text)
          await sleep(OUTPUT_NEXT_PAUSE)
        }
      }
      if (!cancelled) setDone(true)
    })()
  }, [])

  // IntersectionObserver — start when terminal enters viewport
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inViewRef.current) {
          inViewRef.current = true
          runAnimation()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [runAnimation, key])

  // Scroll terminal content to bottom as lines are added
  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight
    }
  }, [lines])

  function replay() {
    inViewRef.current = false
    setKey((k) => k + 1)
    runAnimation()
  }

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-5xl cursor-pointer"
      onClick={done ? replay : undefined}
      title={done ? 'Klicka för att spela om' : undefined}
    >
      {/* Terminal window */}
      <div
        className="rounded-xl border border-white/10 overflow-hidden"
        style={{
          background: '#0d1117',
          boxShadow: '0 0 40px rgba(16,185,129,0.05), 0 8px 32px rgba(0,0,0,0.6)',
        }}
      >
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="ml-3 font-mono text-sm text-gray-400 select-none">
            mattej@kali:~/.devsecops$
          </span>
          {done && (
            <span className="ml-auto font-mono text-[10px] text-[var(--text-muted)] opacity-50 select-none">
              klicka för att spela om
            </span>
          )}
        </div>

        {/* Terminal body */}
        <div
          ref={termRef}
          className="relative p-5 min-h-[400px] max-h-[520px] overflow-y-auto font-mono text-sm"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.008) 2px, rgba(255,255,255,0.008) 4px)',
          }}
        >
          {lines.map((line, i) => {
            if (line.type === 'cmd' || line.type === 'typing') {
              return (
                <div key={i} className="flex gap-2 leading-6">
                  <span className="text-[var(--accent)] select-none flex-shrink-0">$</span>
                  <span className="text-gray-100">
                    {line.text}
                    {line.type === 'typing' && (
                      <span className="inline-block w-[2px] h-[1em] align-middle bg-[var(--accent)] ml-0.5 animate-pulse" />
                    )}
                  </span>
                </div>
              )
            }
            // output — may contain newlines
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="mb-3"
              >
                {line.text.split('\n').map((row, j) => (
                  <div key={j} className="text-gray-500 leading-6">{row}</div>
                ))}
              </motion.div>
            )
          })}

          {/* Blinking cursor after animation done */}
          {done && (
            <div className="flex gap-2 leading-6">
              <span className="text-[var(--accent)] select-none">$</span>
              <span className="inline-block w-[2px] h-[1em] align-middle bg-[var(--accent)] animate-pulse" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Command line renderer ──────────────────────────────────────────────────
function CmdLine({ line }) {
  if (line.startsWith('$ ')) {
    return (
      <div className="flex gap-2 leading-6">
        <span className="text-[var(--accent)] select-none flex-shrink-0">$</span>
        <span className="text-gray-100">{line.slice(2)}</span>
      </div>
    )
  }
  if (line.startsWith('#')) {
    return <div className="text-gray-500 leading-6">{line}</div>
  }
  // continuation / config lines
  return <div className="text-slate-300 leading-6 pl-4">{line}</div>
}

// ── Copy button ────────────────────────────────────────────────────────────
function CopyButton({ commands }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    const text = commands
      .filter((l) => !l.startsWith('#'))
      .join('\n')
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
      title="Kopiera kommandon"
    >
      {copied ? (
        <>
          <Check size={13} weight="bold" className="text-[var(--accent)]" />
          <span className="text-[var(--accent)]">Kopierat!</span>
        </>
      ) : (
        <>
          <Copy size={13} />
          <span>kopiera</span>
        </>
      )}
    </button>
  )
}

// ── Tool content panel ─────────────────────────────────────────────────────
function ToolPanel({ tool }) {
  const catStyle = categoryStyles[tool.category] ?? categoryStyles.Logging

  return (
    <motion.div
      key={tool.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-xl border border-white/10 overflow-hidden"
      style={{ background: '#0d1117' }}
    >
      {/* VS Code-style file tab */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-white/5 bg-white/[0.02]">
        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${catStyle.dot}`} />
        <span className="font-mono text-sm text-gray-200 font-semibold">{tool.name}</span>
        <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${catStyle.pill}`}>
          {tool.category}
        </span>
      </div>

      {/* Panel body */}
      <div className="p-5">
        {/* Description */}
        <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-5">
          {tool.desc}
        </p>

        {/* Command block */}
        <div className="rounded-lg border border-white/5 bg-black/40 overflow-hidden mb-4">
          <div className="flex items-center px-4 py-2 border-b border-white/5 bg-white/[0.02]">
            <span className="font-mono text-xs text-gray-500">kommandon</span>
          </div>
          <div className="p-4 font-mono text-sm overflow-x-auto">
            {tool.commands.map((line, i) => (
              <CmdLine key={i} line={line} />
            ))}
          </div>
        </div>

        {/* Security row */}
        <div className="flex items-start gap-2">
          <ShieldCheck size={15} weight="fill" className="text-[var(--accent)] flex-shrink-0 mt-[2px]" />
          <p className="text-sm text-gray-400 italic leading-relaxed">{tool.security}</p>
        </div>
      </div>
    </motion.div>
  )
}

// ── Tool tab button ────────────────────────────────────────────────────────
function ToolTab({ tool, isActive, onClick }) {
  const Icon = tool.icon
  const catStyle = categoryStyles[tool.category] ?? categoryStyles.Logging

  return (
    <button
      onClick={onClick}
      className={`relative flex flex-col items-center gap-1.5 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 flex-shrink-0 snap-start ${
        isActive
          ? 'bg-[var(--accent)]/10 text-[var(--accent)]'
          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/5'
      }`}
      style={{
        boxShadow: isActive ? '0 0 12px rgba(16,185,129,0.15)' : 'none',
      }}
    >
      {/* Category dot */}
      <span className={`w-1.5 h-1.5 rounded-full ${catStyle.dot} opacity-80`} />
      <Icon
        size={22}
        weight={isActive ? 'fill' : 'duotone'}
        className="transition-colors duration-200"
      />
      <span className="font-mono text-[10px] leading-none whitespace-nowrap">{tool.name}</span>
      {/* Emerald underline when active */}
      {isActive && (
        <motion.div
          layoutId="tab-underline"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-8 bg-[var(--accent)] rounded-full"
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
    </button>
  )
}

// ── Main ───────────────────────────────────────────────────────────────────
export default function Lab() {
  const [activeTool, setActiveTool] = useState(null)
  const tabRowRef = useRef(null)

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'ArrowRight') {
        setActiveTool((prev) => {
          const idx = prev ? tools.findIndex((t) => t.id === prev) : -1
          return tools[Math.min(idx + 1, tools.length - 1)].id
        })
      }
      if (e.key === 'ArrowLeft') {
        setActiveTool((prev) => {
          const idx = prev ? tools.findIndex((t) => t.id === prev) : 0
          return tools[Math.max(idx - 1, 0)].id
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <PageTransition>
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-16 py-16">

        {/* ── HEADER ── */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs text-[var(--accent)] tracking-widest uppercase mb-3">
            // terminal
          </p>
          <h1 className="text-5xl font-semibold text-[var(--text-primary)] tracking-tight md:text-6xl">
            Mitt labb
          </h1>
          <p className="mt-3 text-[var(--text-muted)] text-base md:text-lg">
            Verktygen och kommandona bakom arbetet
          </p>
        </motion.div>

        {/* ── DEL 1: TERMINAL EMULATOR ── */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <TerminalEmulator />
        </motion.div>

        {/* ── DEL 2: TOOL EXPLORER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Tab row */}
          <div className="relative mb-4">
            {/* Left fade */}
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" />
            {/* Right fade */}
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" />

            <div
              ref={tabRowRef}
              className="flex gap-1 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-none"
              style={{ scrollbarWidth: 'none' }}
            >
              {tools.map((tool) => (
                <ToolTab
                  key={tool.id}
                  tool={tool}
                  isActive={activeTool === tool.id}
                  onClick={() => setActiveTool((prev) => (prev === tool.id ? null : tool.id))}
                />
              ))}
            </div>
          </div>

          {/* Content area */}
          <div className="min-h-[200px]">
            <AnimatePresence mode="wait">
              {activeTool ? (
                <ToolPanel
                  key={activeTool}
                  tool={tools.find((t) => t.id === activeTool)}
                />
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center min-h-[160px] rounded-xl border border-white/5 bg-black/20"
                >
                  <p className="font-mono text-sm text-[var(--text-muted)] opacity-60">
                    Klicka på ett verktyg ovan för att se detaljer...
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </PageTransition>
  )
}
