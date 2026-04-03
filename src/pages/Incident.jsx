import { motion } from 'framer-motion'
import {
  UserCircle,
  Wrench,
  ChatTeardrop,
  ArrowRight,
  ClipboardText,
  Bug,
} from '@phosphor-icons/react'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

// ── Animation variants ────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

// ── Glassmorphism card ────────────────────────────────────────────────────────
function GlassCard({ children, className = '' }) {
  return (
    <div className={`relative rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 ${className}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent rounded-t-xl" />
      {children}
    </div>
  )
}

// ── Inline code ───────────────────────────────────────────────────────────────
function Code({ children }) {
  return (
    <code className="font-mono text-[var(--accent)] bg-[var(--accent)]/8 px-2 py-0.5 rounded text-[0.8em]">
      {children}
    </code>
  )
}

// ── Code block ────────────────────────────────────────────────────────────────
function CodeBlock({ children }) {
  return (
    <pre className="font-mono text-sm text-[var(--accent)] bg-white/[0.03] border border-white/10 rounded-lg px-5 py-4 overflow-x-auto leading-relaxed">
      {children}
    </pre>
  )
}

// ── Section divider ───────────────────────────────────────────────────────────
function Divider() {
  return (
    <div className="h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent my-16" />
  )
}

// ── Callout box ───────────────────────────────────────────────────────────────
function Callout({ children }) {
  return (
    <div className="border-l-2 border-[var(--accent)]/50 bg-[var(--accent)]/5 rounded-r-xl pl-5 pr-4 py-4 text-gray-300 text-base leading-relaxed italic">
      {children}
    </div>
  )
}

// ── Role cards ────────────────────────────────────────────────────────────────
const roleCards = [
  {
    icon: UserCircle,
    label: 'Incident Commander',
    text: 'Äger incidenten. Koordinerar teamet, fattar prioriteringsbeslut, kommunicerar status. Debuggar inte, delegerar.',
  },
  {
    icon: Wrench,
    label: 'Teknisk lead',
    text: 'Äger felsökningen. Analyserar mätvärden, identifierar root cause, implementerar fix. Rapporterar status till IC.',
  },
  {
    icon: ChatTeardrop,
    label: 'Kommunikation',
    text: 'Håller stakeholders informerade. Skriver statusuppdateringar, hanterar externa förfrågningar. Håller kommunikationsbördan borta från det tekniska teamet.',
  },
]

// ── BLACKOUT incident events ──────────────────────────────────────────────────
const incidentEvents = [
  {
    time: '08:27',
    severity: 'CRITICAL',
    service: 'inventory-service',
    observation: 'HTTP 500 på /check — kontinuerliga failade requests',
    rootCause: 'Sannolikt fallerat beroende (databasanslutning)',
    action: 'Kontrollera loggar, åtgärda beroendet, starta om podden',
    severityColor: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    dotBorder: 'border-rose-400',
  },
  {
    time: '08:27',
    severity: 'CRITICAL',
    service: 'order-service',
    observation: 'HTTP 500 på /orders — identiskt felmönster som inventory-service',
    rootCause: 'Delat beroende med inventory-service — fallerade samtidigt',
    action: 'Identifiera delat beroende, åtgärda, verifiera återhämtning',
    severityColor: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    dotBorder: 'border-rose-400',
  },
  {
    time: '08:27',
    severity: 'HIGH',
    service: 'report-generator',
    observation: 'P99-latens 9.81s — timeout-risk för användare',
    rootCause: 'Resursflaskhals — CPU eller minne',
    action: 'Höj CPU/minnes-limits i deployment-specen',
    severityColor: 'text-orange-400',
    badgeBg: 'bg-orange-500/10 border-orange-500/30',
    dotBorder: 'border-orange-400',
  },
  {
    time: '09:11',
    severity: 'WARNING',
    service: 'payment-service',
    observation: 'Hög CPU-användning, throttling, CrashLoopBackOff',
    rootCause: 'Minnesläcka — podden dödas när memory limit nås, restartas i loop',
    action: 'Kortsiktigt höj memory limit. Långsiktigt: åtgärda läckan i koden',
    severityColor: 'text-amber-400',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    dotBorder: 'border-amber-400',
  },
]

// ── Post-mortem sections ──────────────────────────────────────────────────────
const postMortemSections = [
  {
    label: 'SAMMANFATTNING',
    content: 'Fyra distinkta produktionsproblem identifierade i namespace observe-lab via Grafana-dashboards och PromQL. Inventory service och order-service visade HTTP 500 från 08:27, sannolikt på grund av ett gemensamt fallerat beroende. Report-generator visade extremt hög P99-latens (9.81s). Payment-service visade CrashLoopBackOff från 09:11 till följd av en minnesläcka.',
  },
  {
    label: 'PÅVERKAN',
    content: 'Användare av inventory-service och order-service fick failade requests från 08:27. Användare av report-generator upplevde extrem latens med timeout-risk. Payment-service var i CrashLoopBackOff-loop från 09:11.',
  },
  {
    label: 'ROOT CAUSES',
    content: 'Inventory-service + order-service: Delat beroende (troligtvis databas) fallerade 08:27. Det faktum att båda tjänsterna visade identiskt felmönster vid exakt samma tidpunkt pekar på ett gemensamt beroende snarare än isolerade problem.\n\nReport-generator: Resursflaskhals. Utan applikationsloggar är det omöjligt att bekräfta exakt orsak, analysen bygger på att P99-latens steg dramatiskt utan att felfrekvensen ökade, vilket tyder på att tjänsten fortfarande svarade men under extrem resurspress.\n\nPayment-service: Minnesläcka. Mönstret är tydligt, memory usage stiger kontinuerligt tills limit nås, podden dödas, restartas och upprepar cykeln.',
  },
  {
    label: 'ÅTGÄRDER',
    content: 'Kortsiktigt: Höj memory limits för payment-service för att bryta CrashLoopBackOff-loopen. Verifiera databasanslutning för inventory/order. Höj resurslimiter för report-generator.\n\nLångsiktigt: Åtgärda minnesläckan i payment-service koden. Implementera circuit breakers för delade beroenden. Sätt upp alerts för memory growth rate, inte bara när limit nås.',
  },
  {
    label: 'VAD JAG LÄRDE MIG',
    content: 'Det svåraste var inte att identifiera problemen, det var att prioritera rätt. Med fyra aktiva incidenter och ingen tydlig rangordning av affärspåverkan måste man fatta ett beslut. Jag prioriterade payment-service (direkt intäktspåverkan) och inventory/order (hög felfrekvens) över report-generator (hög latens men fortfarande funktionell).\n\nAvsaknaden av applikationsloggar var frustrerande men realistisk. I en verklig produktionsmiljö kanske loggarna är otillgängliga, i fel format, eller genererar för mycket brus för att vara användbara under tidspress. Observability handlar om att ha rätt mätvärden på rätt plats, inte om att ha alla mätvärden.',
  },
]

// ── Attack chain steps ────────────────────────────────────────────────────────
const attackChain = [
  'Command injection',
  'RCE',
  'K8s token',
  'Secrets',
  'Session forgery',
  'GCP token',
]

// ── Main component ────────────────────────────────────────────────────────────
export default function Incident() {
  return (
    <PageTransition>
      <div className="px-6 py-16 md:py-24">

        {/* ── HERO / INTRO ── */}
        <SectionReveal>
          <header className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-4">
              // INCIDENT
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-6 leading-tight">
              Incidenthantering är en process, inte en reaktion
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-[640px]">
              Det som skiljer ett moget team från ett omoget är inte att incidenter inte händer.
              Det är vad man gör efteråt.
            </p>
            <div className="mt-8 h-px bg-gradient-to-r from-[var(--accent)]/40 via-[var(--accent)]/10 to-transparent" />
          </header>
        </SectionReveal>

        {/* ── SECTION 01 — Struktur under press ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 01
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Struktur under press
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                En incident utan process är kaos med god avsikt. Alla springer runt, alla försöker
                hjälpa, ingen vet vem som äger vad, och problemet tar längre tid att lösa än det
                hade behövt.
              </p>
              <p>
                SRE-metodiken definierar tydliga roller under en incident: en Incident Commander
                som äger kommunikation och koordinering, en eller flera tekniker som debuggar, och
                en kommunikationsansvarig som håller stakeholders informerade. Rollerna finns inte
                för att vara byråkratiska, de finns för att minska kognitiv last när allt brinner.
              </p>
              <p>
                Det viktigaste beslutet under en incident är ofta inte det tekniska. Det är att
                avgöra när man eskalerar, när man rullar tillbaka, och när man kommunicerar
                externt. Fel timing på något av det kan göra en liten incident till en stor.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Role cards */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {roleCards.map((card) => (
                <motion.div key={card.label} variants={fadeUp} className="h-full">
                  <GlassCard className="h-full">
                    <div className="flex items-center gap-2 mb-3">
                      <card.icon size={18} weight="duotone" className="text-[var(--accent)]" />
                      <span className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase">
                        {card.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">{card.text}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 02 — BLACKOUT ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 02
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              BLACKOUT — namespace observe-lab
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                I vecka 9 fick jag en produktionsmiljö som var sönder. Fyra tjänster med problem,
                Grafana-dashboards, PromQL och inga applikationsloggar. Uppgiften var att leda
                incidentresponsen, identifiera root causes och dokumentera allt som ett post-mortem.
              </p>
              <p>
                Det som var orealistiskt enkelt: jag visste att det var en labb. Det som var
                realistiskt svårt: att fatta beslut med ofullständig information, prioritera rätt
                tjänst först, och hålla analysen strukturerad när man ser flera problem samtidigt.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Incident timeline */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.07]">
                <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase">
                  // incident log — BLACKOUT — namespace: observe-lab
                </p>
              </div>
              <motion.div
                className="divide-y divide-white/[0.06]"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                {incidentEvents.map((ev, i) => (
                  <motion.div key={i} variants={fadeUp} className="p-5 md:p-6">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 flex flex-col items-center gap-2 pt-0.5">
                        <span className={`font-mono text-xs ${ev.severityColor} opacity-90`}>
                          {ev.time}
                        </span>
                        <div className={`w-2.5 h-2.5 rounded-full border-2 ${ev.dotBorder} bg-[var(--bg-base)]`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-3">
                          <span
                            className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border ${ev.badgeBg} ${ev.severityColor}`}
                          >
                            {ev.severity}
                          </span>
                          <span className="font-mono text-sm font-medium text-gray-200">
                            {ev.service}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                          <div>
                            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                              Observation
                            </p>
                            <p className="text-gray-300 leading-relaxed">{ev.observation}</p>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                              Root cause
                            </p>
                            <p className="text-gray-300 leading-relaxed">{ev.rootCause}</p>
                          </div>
                          <div>
                            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider mb-1">
                              Åtgärd
                            </p>
                            <p className="text-gray-300 leading-relaxed">{ev.action}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </GlassCard>
          </div>
        </SectionReveal>

        {/* PromQL queries */}
        <SectionReveal>
          <div className="mx-auto max-w-[760px] mb-10">
            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-3">
              // PromQL-queries körda under analysen
            </p>
            <CodeBlock>{`rate(http_requests_total{status="500"}[5m])
histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m]))
container_memory_usage_bytes{namespace="observe-lab"}`}</CodeBlock>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 03 — Post-mortem ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 03
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Post-mortem: BLACKOUT 2026-03-17
            </h2>
          </section>
        </SectionReveal>

        {/* Post-mortem document */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.07] flex items-center gap-3">
                <ClipboardText size={16} weight="duotone" className="text-[var(--accent)]" />
                <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest">
                  // post-mortem — blameless — 2026-03-17
                </p>
              </div>
              <motion.div
                className="divide-y divide-white/[0.06]"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
              >
                {postMortemSections.map((s) => (
                  <motion.div key={s.label} variants={fadeUp} className="px-5 md:px-6 py-5">
                    <p className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-widest mb-3">
                      {s.label}
                    </p>
                    <div className="space-y-3">
                      {s.content.split('\n\n').map((para, j) => (
                        <p key={j} className="text-sm text-gray-300 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </GlassCard>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 04 — Operation Lockdown ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 04
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              När du är angriparen
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                I vecka 10 bytte vi perspektiv. Istället för att försvara ett system skulle vi
                attackera det och identifiera hela attackkedjan från initial access till full
                kompromittering.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Attack chain flow */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard>
              <div className="flex items-center gap-2 mb-5">
                <Bug size={16} weight="duotone" className="text-rose-400" />
                <p className="font-mono text-[10px] text-rose-400 uppercase tracking-widest">
                  // attack chain — Operation Lockdown
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {attackChain.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-200 bg-rose-500/5 border border-rose-500/20 rounded-lg px-3 py-1.5 whitespace-nowrap">
                      {step}
                    </span>
                    {i < attackChain.length - 1 && (
                      <ArrowRight size={14} className="text-rose-400/40 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Det som gick utöver uppgiftens scope: jag hittade en läckt{' '}
                <Code>SECRET_KEY</Code> via ett enkelt curl-anrop mot applikationen. Med den nyckeln
                gick det att förfalska en giltig session-cookie och logga in som admin, utan att
                känna till något lösenord.
              </p>
              <p>
                Det var inte något uppgiften frågade efter. Men när man ser att en Flask-app
                exponerar sin <Code>SECRET_KEY</Code> är det exakt den typen av chaining man testar
                i verkligheten. Extra cred för det, men viktigare: det befäste varför secrets
                aldrig ska ligga i kod eller exponeras via endpoints.
              </p>
            </div>
          </section>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── AVSLUTNING ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-10">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // REFLEKTION
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Vad det här ändrade
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Innan kursen tänkte jag på incidenter som tekniska problem som ska lösas. Nu tänker
                jag på dem som informationsproblem, du vet inte tillräckligt, du har inte
                tillräckligt med tid, och du måste ändå fatta beslut.
              </p>
              <p>
                Post-mortem-processen är det som gör att nästa incident blir lättare. Inte för att
                du löste den här snabbare, utan för att du dokumenterade vad du lärde dig, och
                systemet är lite bättre än det var igår.
              </p>
              <p>
                BLACKOUT var den labben som landade hårdast. Den satte mig i en situation där
                verktygen var begränsade och informationen var ofullständig, precis som det är på
                riktigt.
              </p>
            </div>
          </section>
        </SectionReveal>

      </div>
    </PageTransition>
  )
}
