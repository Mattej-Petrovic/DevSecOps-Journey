import { motion } from 'framer-motion'
import {
  ArrowRight,
  ShieldCheck,
  HardDrive,
  Lock,
  Camera,
  FirstAid,
  Package,
  Signature,
  Scales,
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

// ── Security decision cards ───────────────────────────────────────────────────
const securityCards = [
  {
    icon: HardDrive,
    label: 'ufw + fail2ban',
    text: 'Host-baserad brandvägg med default deny incoming, tillåt bara SSH. fail2ban bannar IP-adresser efter 3 misslyckade försök i 1 timme.',
  },
  {
    icon: Lock,
    label: 'SSH-härdning',
    text: 'Root-login avstängt, lösenordsautentisering av, MaxAuthTries 3, Protocol 2. Konfigurerat via startup-script vid uppstart.',
  },
  {
    icon: Camera,
    label: 'Snapshot-policy',
    text: 'Dagliga snapshots kl. 03:00 med 7 dagars retention. KEEP_AUTO_SNAPSHOTS — snapshots överlever om källdisken raderas.',
  },
  {
    icon: FirstAid,
    label: 'DR-plan',
    text: 'RPO: 24h (dagliga snapshots). RTO: minuter — terraform apply skapar identisk VM från kod. Ingen manuell återuppbyggnad.',
  },
]

// ── Pipeline steps ────────────────────────────────────────────────────────────
const pipelineSteps = [
  'terraform fmt',
  'Trivy IaC-scan',
  'terraform validate',
  'terraform plan',
  'terraform apply',
]

// ── Compliance cards ──────────────────────────────────────────────────────────
const complianceCards = [
  {
    icon: Package,
    label: 'SBOM',
    title: 'Software Bill of Materials',
    text: 'En komplett inventering av vad imagen innehåller, varje OS-paket, varje Python-beroende, version och licens. Genererad med Trivy i CycloneDX-format. När en ny sårbarhet publiceras tar det sekunder att avgöra om den är relevant för den här imagen, utan att inspektera varje lager manuellt. EU Cyber Resilience Act kommer göra SBOM obligatoriskt. Det är bra att ha gjort det redan.',
    extra: null,
  },
  {
    icon: Signature,
    label: 'Cosign',
    title: 'Image-signering',
    text: 'Imagen är kryptografiskt signerad med Cosign via Sigstores publika PKI. Signaturen registreras i ett transparent log, det går inte att manipulera imagen utan att signaturen bryts. I produktion innebär det att man kan verifiera att det som körs i klustret faktiskt är identiskt med det som byggdes och granskades.',
    extra: 'cosign sign --yes mattejpetrovic/my-app:hardened',
  },
  {
    icon: Scales,
    label: 'OPA Gatekeeper',
    title: 'Policy-enforcement i Kubernetes',
    text: 'Tre egna policies deployade i namespace m4k-gang via OPA Gatekeeper. Gatekeeper kör i admission control, policies evalueras innan resursen skapas i klustret. En pod som bryter mot en policy nekas direkt, oavsett vem som deployade den.',
    policies: [
      { name: 'require-team-label', desc: 'pods måste ha team-label' },
      { name: 'block-latest-tag', desc: ':latest-taggen blockeras' },
      { name: 'require-resource-limits', desc: 'CPU och minneslimiter krävs' },
    ],
  },
]

// ── Hardening items ───────────────────────────────────────────────────────────
const hardeningItems = [
  { label: 'SSH', value: 'root-login av, lösenord av, MaxAuthTries 3, Protocol 2' },
  { label: 'Kernel', value: 'IP forwarding av, SYN cookies på, ICMP redirects blockerade, martians loggade' },
  { label: 'Filrättigheter', value: '/etc/shadow 640, /etc/gshadow 640' },
  { label: 'Lösenordspolicy', value: 'minlängd 14, krav på versaler/siffror/specialtecken' },
  { label: 'Auditd', value: 'systemhändelser loggas och sparas' },
  { label: 'Borttaget', value: 'telnet, rsh' },
]

// ── Main component ────────────────────────────────────────────────────────────
export default function Cloud() {
  return (
    <PageTransition>
      <div className="px-6 py-16 md:py-24">

        {/* ── HERO / INTRO ── */}
        <SectionReveal>
          <header className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-4">
              // MOLN
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight mb-6 leading-tight">
              Molnarkitektur handlar om avvägningar, inte om att hitta ett “rätt” svar
            </h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-[640px]">
              GCP, Terraform, containrar och compliance är verktyg. Det intressanta är hur och varför man väljer att använda dem.
            </p>
            <div className="mt-8 h-px bg-gradient-to-r from-[var(--accent)]/40 via-[var(--accent)]/10 to-transparent" />
          </header>
        </SectionReveal>

        {/* ── SECTION 01 — Lab 1: GCP + Terraform ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 01
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Infrastruktur som kod — från scratch
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                Lab 1 handlade om att provisionera en VM i Google Cloud Platform med Terraform och
                sätta upp en komplett CI/CD-pipeline för infrastrukturen. Inte klicka ihop något i
                ett GUI, skriva det som kod, versionera det, och låta pipelinen köra det.
              </p>
              <p>
                Maskinen: <Code>e2-micro</Code>, Ubuntu 22.04, europe-west4 (Nederlanderna). Valet
                av region var inte självklart. Uppgiften pekade mot europe-north1, men det var slut
                på kapacitet. europe-west1 gav 400-fel. Jag avvaktade med att byta till europe-west4
                tills läraren bekräftade att det var okej, inte för att jag inte visste hur, utan
                för att jag visste att en annan region innebar högre kostnad och ville ha det
                godkänt innan.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Pipeline flow */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard>
              <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-5">
                // GitHub Actions — CI/CD pipeline för Terraform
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

        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-10">
            <Callout>
              Pipelinen kör på varje push och PR mot main. Apply sker bara vid push till main,
              inte vid PR. Det är en medveten separation: en PR ska aldrig råka trigga
              infrastrukturförändringar.
            </Callout>
          </section>
        </SectionReveal>

        {/* Security decision cards */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {securityCards.map((card) => (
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

        {/* Terraform snippet */}
        <SectionReveal>
          <div className="mx-auto max-w-[760px] mb-10">
            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-3">
              // main.tf — snapshot-policy
            </p>
            <CodeBlock>{`resource "google_compute_resource_policy" "daily_backup" {
  snapshot_schedule_policy {
    schedule {
      daily_schedule {
        days_in_cycle = 1
        start_time    = "03:00"
      }
    }
    retention_policy {
      max_retention_days    = 7
      on_source_disk_delete = "KEEP_AUTO_SNAPSHOTS"
    }
  }
}`}</CodeBlock>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 02 — Container Security ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 02
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              1486 sårbarheter till 4
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                Lab 2 börjar med en medvetet sårbar Docker-image. Bygg den, skanna den, förstå
                varför den är sårbar och åtgärda det systematiskt.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Before / After comparison */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Before */}
              <div className="relative rounded-xl border border-red-500/20 bg-red-500/[0.04] p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent rounded-t-xl" />
                <p className="font-mono text-[10px] text-red-400 uppercase tracking-widest mb-5">
                  // BEFORE
                </p>
                <div className="space-y-3 text-sm">
                  <Row label="Image" value="python:3.8 (debian 12.7)" dim />
                  <Row label="Flask" value="1.0.0" dim />
                  <div className="pt-1">
                    <p className="text-gray-500 text-[11px] font-mono uppercase tracking-wider mb-1.5">Sårbarheter</p>
                    <p className="text-red-400 font-bold text-2xl font-mono">1486</p>
                    <p className="text-gray-400 text-xs mt-1">1300 HIGH + 181 CRITICAL (OS)</p>
                    <p className="text-gray-400 text-xs">5 HIGH (Python)</p>
                  </div>
                  <Row label="Kör som" value="root" dim />
                  <Row label="Healthcheck" value="saknas" dim />
                  <Row label="Pip-cache" value="kvar i imagen" dim />
                </div>
              </div>
              {/* After */}
              <div className="relative rounded-xl border border-[var(--accent)]/20 bg-[var(--accent)]/[0.04] p-6">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent rounded-t-xl" />
                <div className="flex items-center gap-2 mb-5">
                  <ShieldCheck size={14} weight="duotone" className="text-[var(--accent)]" />
                  <p className="font-mono text-[10px] text-[var(--accent)] uppercase tracking-widest">
                    // AFTER — härdad
                  </p>
                </div>
                <div className="space-y-3 text-sm">
                  <Row label="Image" value="python:3.12-slim-bookworm" accent />
                  <Row label="Flask" value="3.0.0" accent />
                  <div className="pt-1">
                    <p className="text-gray-500 text-[11px] font-mono uppercase tracking-wider mb-1.5">Sårbarheter</p>
                    <p className="text-[var(--accent)] font-bold text-2xl font-mono">4</p>
                    <p className="text-gray-400 text-xs mt-1">2 HIGH + 2 CRITICAL (will_not_fix)</p>
                    <p className="text-gray-400 text-xs">0 Python</p>
                  </div>
                  <Row label="Kör som" value="appuser (non-root)" accent />
                  <Row label="Healthcheck" value="✓" accent />
                  <Row label="Pip-cache" value="borttagen (--no-cache-dir)" accent />
                </div>
              </div>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-10">
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                De 4 kvarvarande sårbarheterna i den härdade imagen (CVE-2026-0861 i glibc,
                CVE-2025-7458 i sqlite, CVE-2023-45853 i zlib) är antingen markerade "will_not_fix"
                av Debian eller saknar fix i skrivande stund. Det är inte ett misslyckande, det är
                verkligheten med containerimage-underhåll. Det viktiga är att veta att de finns,
                förstå risknivån, och ha en SBOM som gör det enkelt att kontrollera om framtida
                patchar är relevanta.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Hardened Dockerfile */}
        <SectionReveal>
          <div className="mx-auto max-w-[760px] mb-10">
            <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest mb-3">
              // Dockerfile — härdad
            </p>
            <CodeBlock>{`FROM python:3.12-slim-bookworm

RUN groupadd -r appgroup && useradd -r -g appgroup appuser

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY --chown=appuser:appgroup app.py .
USER appuser
EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:5000/')" || exit 1

CMD ["python", "app.py"]`}</CodeBlock>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 03 — SBOM, Cosign, Gatekeeper ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 03
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Tre lager ovanpå en härdad image
            </h2>
          </section>
        </SectionReveal>

        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <motion.div
              className="flex flex-col gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {complianceCards.map((card) => (
                <motion.div key={card.label} variants={fadeUp}>
                  <GlassCard>
                    <div className="flex items-center gap-2 mb-1">
                      <card.icon size={18} weight="duotone" className="text-[var(--accent)]" />
                      <span className="font-mono text-[10px] text-[var(--accent)] tracking-widest uppercase">
                        {card.label}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-100 mb-3">{card.title}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed mb-3">{card.text}</p>
                    {card.extra && (
                      <code className="font-mono text-[var(--accent)] bg-[var(--accent)]/8 px-3 py-1.5 rounded text-sm block w-fit">
                        {card.extra}
                      </code>
                    )}
                    {card.policies && (
                      <div className="mt-3 space-y-1.5">
                        {card.policies.map((p) => (
                          <div key={p.name} className="flex items-baseline gap-3">
                            <code className="font-mono text-xs text-[var(--accent)] bg-[var(--accent)]/8 px-2 py-0.5 rounded shrink-0">
                              {p.name}
                            </code>
                            <span className="text-xs text-gray-500">{p.desc}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── SECTION 04 — Kostnad, säkerhet och compliance ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px]">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // 04
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Kostnad, säkerhet och compliance hänger ihop
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px] mb-10">
              <p>
                <Code>e2-micro</Code> är den billigaste VM-typen i GCP. Det var ett medvetet val,
                 kursmiljön kräver inte mer kapacitet, och onödig storlek kostar pengar utan att
                tillföra säkerhet. Däremot sparar man inte pengar på att skippa snapshots eller
                avstå från härdning.
              </p>
              <p>
                Kapacitetsproblemen i europe-north1 och europe-west1 var ett konkret exempel på det
                som inte syns i en kostnadskalkyl: tillgänglighet är också en säkerhetsfråga. En VM
                du inte kan starta är lika oanvändbar som en som är nere.
              </p>
              <p>
                CIS Benchmark-härdningen i startup-scriptet (SSH-konfiguration, kernel-parametrar
                via sysctl, auditd, lösenordspolicy) är inte compliance-theater, det är grundnivå
                för en VM som är exponerad mot internet. Lynis körs automatiskt vid uppstart och
                sparar audit-rapporten till <Code>/var/log/lynis-audit.log</Code>.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* Hardening table */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-10">
            <GlassCard className="p-0 overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.07]">
                <p className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-widest">
                  // CIS Benchmark — härdningsåtgärder
                </p>
              </div>
              <div className="divide-y divide-white/[0.06]">
                {hardeningItems.map((item) => (
                  <div key={item.label} className="flex gap-4 px-5 py-3.5 items-baseline">
                    <span className="font-mono text-xs text-[var(--accent)] shrink-0 w-28">
                      {item.label}
                    </span>
                    <span className="text-sm text-gray-400 leading-relaxed">{item.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </SectionReveal>

        <div className="mx-auto max-w-[760px]"><Divider /></div>

        {/* ── AVSLUTNING ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-16">
            <p className="font-mono text-xs text-[var(--text-muted)] tracking-widest uppercase mb-3">
              // REFLEKTION
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Det som fastnade
            </h2>
            <div className="space-y-6 text-gray-300 leading-[1.8] text-base md:text-[17px]">
              <p>
                Det viktigaste från Lab 1 var inte Terraform-syntaxen. Det var att infrastruktur
                som kod tvingar dig att fatta explicita beslut, du kan inte klicka förbi en
                inställning utan att märka det. Varje säkerhetsbeslut syns i koden, är versionerat,
                och kan granskas.
              </p>
              <p>
                Från Lab 2 fastnade något annat: skillnaden mellan <Code>python:3.8</Code> och{' '}
                <Code>python:3.12-slim</Code> är 1482 sårbarheter. Det är inte hårt arbete, det
                är ett radbyte i en Dockerfile. Den insikten om att attackytan till stor del
                bestäms av vad man tar med från start, inte av vad man lägger till efteråt, är den
                som stannar kvar.
              </p>
            </div>
          </section>
        </SectionReveal>

      </div>
    </PageTransition>
  )
}

// ── Helper: comparison row ────────────────────────────────────────────────────
function Row({ label, value, accent, dim }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-gray-500 text-xs font-mono w-24 shrink-0">{label}</span>
      <span className={`text-xs leading-relaxed ${accent ? 'text-[var(--accent)]' : dim ? 'text-gray-500' : 'text-gray-300'}`}>
        {value}
      </span>
    </div>
  )
}
