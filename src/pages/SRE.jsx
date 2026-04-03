import { motion } from 'framer-motion'
import {
  ChartLine,
  Target,
  Gauge,
  WarningCircle,
  CheckCircle,
  Eye,
  Prohibit,
  ArrowsCounterClockwise,
  Users,
  ArrowRight,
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

// ── SLO concept cards ─────────────────────────────────────────────────────────
const sloCards = [
  {
    icon: ChartLine,
    label: 'SLI',
    title: 'Service Level Indicator',
    text: 'Det du faktiskt mäter. Request success rate, latens, felfrekvens. Utan SLIs vet du inte om systemet mår bra eller dåligt.',
  },
  {
    icon: Target,
    label: 'SLO',
    title: 'Service Level Objective',
    text: 'Målet du sätter. 99.9% availability = max 8.7 timmar nedetid per år. Inte ett löfte till användaren, ett internt mål för att fatta beslut.',
  },
  {
    icon: Gauge,
    label: 'EB',
    title: 'Error Budget',
    text: 'Utrymmet mellan ditt SLO och 100%. Om du har 0.1% budget kvar tar du inga fler risker den månaden. Om du har mycket kvar, deploy mer aggressivt.',
  },
]

// ── BLACKOUT incident data ────────────────────────────────────────────────────
const incidentEvents = [
  {
    time: '08:27',
    severity: 'CRITICAL',
    service: 'inventory-service',
    observed: 'HTTP 500 på /check — kontinuerliga failade requests',
    rootCause: 'Sannolikt fallerat beroende, t.ex. databasanslutning',
    fix: 'Kontrollera loggar, åtgärda beroendet, starta om podden',
    severityColor: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    dotBorder: 'border-rose-400',
  },
  {
    time: '08:27',
    severity: 'CRITICAL',
    service: 'order-service',
    observed: 'HTTP 500 på /orders — identiskt felmönster som inventory-service',
    rootCause: 'Delat beroende med inventory-service som fallerat samtidigt',
    fix: 'Identifiera delat beroende via loggar, åtgärda och verifiera återhämtning',
    severityColor: 'text-rose-400',
    badgeBg: 'bg-rose-500/10 border-rose-500/30',
    dotBorder: 'border-rose-400',
  },
  {
    time: '08:27',
    severity: 'HIGH',
    service: 'report-generator',
    observed: 'P99-latens 9.81s — rapporter laddade extremt långsamt, timeout-risk',
    rootCause: 'Resursflaskhals — CPU eller minne',
    fix: 'Höj CPU/minnes-limits i deployment-specen',
    severityColor: 'text-orange-400',
    badgeBg: 'bg-orange-500/10 border-orange-500/30',
    dotBorder: 'border-orange-400',
  },
  {
    time: '09:11',
    severity: 'WARNING',
    service: 'payment-service',
    observed: 'Hög CPU-användning, throttling, frekventa omstarter (CrashLoopBackOff)',
    rootCause: 'Minnesläcka — podden dödas när memory limit nås och restartas i loop',
    fix: 'Kortsiktigt: höj memory limit. Långsiktigt: åtgärda läckan i koden',
    severityColor: 'text-amber-400',
    badgeBg: 'bg-amber-500/10 border-amber-500/30',
    dotBorder: 'border-amber-400',
  },
]

// ── Pipeline steps ────────────────────────────────────────────────────────────
const pipelineSteps = [
  'git push',
  'GitHub Actions',
  'Trivy IaC-scan',
  'Terraform plan/apply',
  'GKE',
  'Slack-notis',
]

// ── Takeaway cards ────────────────────────────────────────────────────────────
const takeawayCards = [
  {
    icon: Eye,
    title: 'Mät användarupplevelsen',
    text: 'En server kan ha 100% CPU och fortfarande leverera snabba svar. SLI:er ska reflektera vad användarna faktiskt upplever.',
  },
  {
    icon: Prohibit,
    title: 'Acceptera att saker går fel',
    text: '100% uptime är en illusion. Error budgets tvingar dig att bestämma hur mycket fel som är okej, och prioritera utifrån det.',
  },
  {
    icon: ArrowsCounterClockwise,
    title: 'Automatisera bort toil',
    text: 'Varje gång du manuellt fixar samma problem har du missat en möjlighet att bygga ett system som fixar sig självt.',
  },
  {
    icon: Users,
    title: 'Lär av incidenter',
    text: 'Blameless post-mortems handlar inte om att vara snäll — de handlar om att faktiskt hitta och fixa grundorsaken.',
  },
]

// ── Main component ────────────────────────────────────────────────────────────
export default function SRE() {
  return (
    <PageTransition>
      <div className="px-6 py-16 md:py-24">

        {/* ── HERO / INTRO ── */}
        <SectionReveal>
          <header className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-4">
              // DRIFT
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-6 leading-tight">
              Drift börjar inte när bygget är klart
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-[640px]">
              SRE handlar inte om att släcka bränder snabbare, utan om att bygga system som inte kollapsar när det brinner.
            </p>
            <div className="mt-8 h-px bg-gradient-to-r from-[var(--accent)]/40 via-[var(--accent)]/10 to-transparent" />
          </header>
        </SectionReveal>

        {/* ── SECTION 01 — Inte bara ett fancy namn ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 01
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Inte bara ett fint namn
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Innan kursen var SRE ett begrepp jag hört, men aldrig riktigt förstått. Site Reliability Engineering, okej, men vad innebär det i praktiken? För mig lät det mest som ett annat sätt att säga drifttekniker.
              </p>
              <p>
                Det som fick det att klicka var kopplingen mellan utveckling och drift. SRE handlar inte om att ha ett separat team som fixar problem när något går sönder, utan om att bygga system på ett sätt där tillförlitlighet redan är en del från början. Automation, mätbarhet och tydliga processer för när saker går fel.
              </p>
              <Callout>
                "What happens when you ask a software engineer to design an operations function."
                — Google om SRE
              </Callout>
              <p>
                Istället för att manuellt reagera på varje incident bygger man system som kan hantera problem själva, och processer som gör att man faktiskt lär sig något varje gång något går fel istället för att bara fixa det snabbt och gå vidare.
              </p>
            </div>
          </section>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 02 — Mäta det som spelar roll ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 02
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Mäta det som spelar roll
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                En av de viktigaste sakerna jag lärde mig var hur SRE-team faktiskt definierar
                "tillförlitlighet". Det handlar inte om att sikta på 100% uptime, det är varken
                realistiskt eller önskvärt.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* SLO cards — full bleed */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 md:p-7">
              <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
              >
                {sloCards.map((card) => (
                  <motion.div key={card.title} variants={fadeUp} className="h-full">
                    <GlassCard className="h-full">
                      <div className="flex items-center gap-2 mb-4">
                        <card.icon size={20} weight="duotone" className="text-[var(--accent)]" />
                        <span className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase">
                          {card.label}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-gray-100 mb-2 leading-snug">
                        {card.title}
                      </h3>
                      <p className="text-sm text-gray-400 leading-relaxed">{card.text}</p>
                    </GlassCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Det jag förstod sent men som var viktigt: error budget är inte ett straff. Det är ett
                verktyg för att ha ett faktabaserat samtal om risk. Har teamet bränt igenom budgeten?
                Då pausar ni nya features och fokuserar på stabilitet. Har ni mycket kvar? Då har ni
                råd att experimentera. Det tar bort tyckandet.
              </p>
            </div>
          </section>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 03 — BLACKOUT ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 03
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              BLACKOUT — felsökning utan applikationsloggar
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                I vecka 9 fick vi en produktionsmiljö i namespace{' '}
                <Code>observe-lab</Code> som var sönder. Uppgiften: identifiera vad som hade gått
                fel, varför, och vad som borde göras. Utan tillgång till applikationsloggar, bara
                Grafana-dashboards och PromQL.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Incident timeline — expanded width */}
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
                      {/* Left: time + dot */}
                      <div className="shrink-0 flex flex-col items-center gap-2 pt-0.5">
                        <span className={`font-mono text-xs ${ev.severityColor} opacity-90`}>
                          {ev.time}
                        </span>
                        <div className={`w-2.5 h-2.5 rounded-full border-2 ${ev.dotBorder} bg-[var(--bg-base)]`} />
                      </div>
                      {/* Right: content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-2">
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
                              Observerat
                            </p>
                            <p className="text-gray-300 leading-relaxed">{ev.observed}</p>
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
                            <p className="text-gray-300 leading-relaxed">{ev.fix}</p>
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
              // PromQL-queries körda under BLACKOUT
            </p>
            <CodeBlock>{`rate(http_requests_total{status="500"}[5m])
histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m]))
container_memory_usage_bytes{namespace="observe-lab"}`}</CodeBlock>
          </div>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Det svåraste med BLACKOUT var inte PromQL-syntaxen. Det var att fatta beslut med
                ofullständig information. Utan applikationsloggar jobbar man på mönster och
                sannolikhet, precis som i verkligheten. Det lärde mig mer om observability än någon
                föreläsning hade gjort: om du inte har rätt mätvärden på rätt plats är du blind när
                det väl brinner.
              </p>
            </div>
          </section>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 04 — Blameless ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 04
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Blameless är inte att låtsas att ingen gjort fel
            </h2>
          </section>
        </SectionReveal>

        {/* Blameful vs Blameless split */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Blameful */}
              <div className="relative rounded-xl border border-red-500/20 bg-red-500/[0.04] p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent rounded-t-xl" />
                <div className="flex items-center gap-2 mb-5">
                  <WarningCircle size={18} weight="duotone" className="text-red-400" />
                  <p className="font-mono text-[10px] text-red-400 uppercase tracking-widest">
                    Blameful
                  </p>
                </div>
                <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                  <li className="flex gap-2"><span className="text-red-400 shrink-0 mt-0.5">×</span>"Vem deployade den här ändringen?"</li>
                  <li className="flex gap-2"><span className="text-red-400 shrink-0 mt-0.5">×</span>Fokus på person</li>
                  <li className="flex gap-2"><span className="text-red-400 shrink-0 mt-0.5">×</span>Incident döljs eller minimeras</li>
                  <li className="flex gap-2"><span className="text-red-400 shrink-0 mt-0.5">×</span>Teamet lär sig ingenting</li>
                  <li className="flex gap-2"><span className="text-red-400 shrink-0 mt-0.5">×</span>Nästa incident är lika trolig</li>
                </ul>
              </div>
              {/* Blameless */}
              <div className="relative rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent rounded-t-xl" />
                <div className="flex items-center gap-2 mb-5">
                  <CheckCircle size={18} weight="duotone" className="text-[var(--accent)]" />
                  <p className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-widest">
                    Blameless
                  </p>
                </div>
                <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
                  <li className="flex gap-2"><span className="text-[var(--accent)] shrink-0 mt-0.5">✓</span>"Vad i systemet möjliggjorde det här felet?"</li>
                  <li className="flex gap-2"><span className="text-[var(--accent)] shrink-0 mt-0.5">✓</span>Fokus på process och struktur</li>
                  <li className="flex gap-2"><span className="text-[var(--accent)] shrink-0 mt-0.5">✓</span>Incident dokumenteras öppet</li>
                  <li className="flex gap-2"><span className="text-[var(--accent)] shrink-0 mt-0.5">✓</span>Teamet lär sig och förbättrar</li>
                  <li className="flex gap-2"><span className="text-[var(--accent)] shrink-0 mt-0.5">✓</span>Nästa incident är mindre trolig</li>
                </ul>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Blameless post-mortems är inte ett sätt att undvika ansvar. Det är ett sätt att
                rikta energin rätt. Om en person kan råka ut för en incident kan nästa person det
                också, det är systemet som behöver ändras, inte personen som behöver skämmas. Det
                gör att folk vågar rapportera problem tidigt istället för att dölja dem tills de
                exploderar.
              </p>
            </div>
          </section>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 05 — Pipeline (Boiler Room) ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 05
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Från lokal miljö till produktion
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                Som teamleader i M4K Gang ansvarade jag för den övergripande pipeline-arkitekturen
                 att driva Kubernetes-deployments från lokalt Kind-kluster till GKE, bygga om
                Dockerfile med multi-stage och distroless, och se till att submissions kom in varje
                vecka.
              </p>
              <p>
                Det som gick smidigt: rolling updates med resource limits och hälsoprober fungerade
                direkt. Jag fick utmärkelsen Rolling Update Expert i vecka 5 för zero-downtime
                deploys.
              </p>
              <p>
                Det som inte gick smidigt: HPA visade{' '}
                <Code>cpu: &lt;unknown&gt;</Code> i det lokala klustret, metrics-server saknades.
                Jag flaggade det som observation istället för att ignorera det, och det lyftes senare
                i kurssammanfattningen. Det är den typen av felsökning som faktiskt bygger förståelse.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Pipeline flow */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard>
              <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-5">
                // pipeline — M4K Gang
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {pipelineSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="font-mono text-sm text-gray-200 bg-white/[0.06] border border-white/10 rounded-lg px-3 py-1.5 whitespace-nowrap">
                      {step}
                    </span>
                    {i < pipelineSteps.length - 1 && (
                      <ArrowRight size={14} className="text-[var(--accent)]/50 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── AVSLUTNING / REFLEKTION ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-10">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // REFLEKTION
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Vad jag tar med mig
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                SRE är ett mindset mer än en roll. Det handlar om att ta bort gissandet, mäta rätt
                saker, sätta rimliga mål, och ha en process för när saker går fel som faktiskt gör
                att organisationen lär sig.
              </p>
              <p>
                BLACKOUT var den labben som landade hårdast. Inte för att den var svårast tekniskt,
                utan för att den satte mig i en situation som liknar verkligheten: du har dashboards,
                du har mätvärden, och du måste fatta beslut. Utan fullständig information. Under
                tidspress.
              </p>
              <p>
                Det är det SRE tränar, inte att saker aldrig går sönder, utan att du vet vad du gör
                när de gör det.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Takeaway grid */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-16">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {takeawayCards.map((card) => (
                <motion.div key={card.title} variants={fadeUp} className="h-full">
                  <GlassCard className="h-full">
                    <card.icon size={22} weight="duotone" className="text-[var(--accent)] mb-3" />
                    <h3 className="text-sm font-semibold text-gray-100 mb-2">{card.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{card.text}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </SectionReveal>

      </div>
    </PageTransition>
  )
}
