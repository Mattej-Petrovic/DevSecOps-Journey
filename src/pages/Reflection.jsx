import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

function GlassCard({ children, className = '' }) {
  return (
    <div className={`relative rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-sm overflow-hidden ${className}`}>
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent" />
      {children}
    </div>
  )
}

function Callout({ children }) {
  return (
    <div className="border-l-2 border-[var(--accent)]/60 bg-[var(--accent)]/[0.04] rounded-r-xl pl-5 pr-4 py-4 text-gray-200 text-base leading-relaxed italic my-8">
      {children}
    </div>
  )
}

export default function Reflection() {
  return (
    <PageTransition>
      <div className="px-6 py-16 md:py-24">

        {/* ── HERO ── */}
        <SectionReveal>
          <header className="mx-auto max-w-[760px] mb-20">
            <motion.p
              className="font-mono text-xs text-[var(--accent)]/70 tracking-widest uppercase mb-5"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
            >
              // REFLEKTION
            </motion.p>
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-tight leading-tight mb-6"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
            >
              Tio veckor är kort tid för att förändra hur man tänker
            </motion.h1>
            <motion.p
              className="text-lg text-gray-400 leading-relaxed max-w-xl"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              Det här är inte en sammanfattning av kursen.
              Det är en redogörelse för vad som faktiskt förändrades.
            </motion.p>
            <motion.div
              className="mt-8 h-px bg-gradient-to-r from-[var(--accent)]/40 via-[var(--accent)]/10 to-transparent"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
            />
          </header>
        </SectionReveal>

        {/* ── SEKTION 01 ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--accent)]/60 tracking-widest uppercase mb-4">// 01</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Säkerhet är inte ett lager man lägger på efteråt
            </h2>
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-[1.8]">
              <p>
                Innan kursen var min bild av säkerhet enkel: se till att inga secrets
                hamnar publikt, håll lösenord borta från koden. Det räcker inte,
                det är knappt en start.
              </p>
              <p>
                Det som förändrade bilden var att se hur många attackytor som skapas
                av beslut man inte ens tänker på som säkerhetsbeslut. Vilken basimage
                man väljer till en Docker-container. Vilken Python-version man kör.
                Om man pinnar sina beroenden eller låter dem flyta. Om man kör
                som root eller som en dedikerad användare.
              </p>
              <p>
                Lab 2 gjorde det konkret: <code className="font-mono text-[var(--accent)] bg-white/5 px-1.5 py-0.5 rounded text-sm">python:3.8</code> med Flask 1.0 gav 1486 sårbarheter
                vid Trivy-scan, 181 CRITICAL, 1300 HIGH. Inte för att någon gjort något
                aktivt fel. Utan för att jag använde en gammal basimage utan att tänka
                på konsekvenserna. Efter härdning: 4 sårbarheter, varav de kvarvarande
                är markerade <code className="font-mono text-[var(--accent)] bg-white/5 px-1.5 py-0.5 rounded text-sm">will_not_fix</code> av Debian. Det är en radikal skillnad som
                i princip handlar om ett radbytte i en Dockerfile.
              </p>
              <p>
                CI/CD-pipelinen var en annan ögonöppnare. Att sätta upp GitHub Actions
                med branch protection, att main-branchen fysiskt inte går att merga till
                om Trivy-scan, <code className="font-mono text-[var(--accent)] bg-white/5 px-1.5 py-0.5 rounded text-sm">terraform fmt</code> eller tester failar är en form av
                säkerhet som inte kräver att någon person kommer ihåg att göra rätt.
                Det är inbyggt i processen. Det är den typen av säkerhet som faktiskt håller.
              </p>
            </div>
            <Callout>
              Säkerhet som beror på att folk kommer ihåg att göra rätt är inte säkerhet.
              Det är hopp.
            </Callout>
          </section>
        </SectionReveal>

        {/* ── SEKTION 02 ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--accent)]/60 tracking-widest uppercase mb-4">// 02</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Bra gruppdynamik är en multiplikator
            </h2>
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-[1.8]">
              <p>
                Jag har alltid varit mest effektiv när jag jobbar ensam. Ingen
                koordinering, inga kompromisser, ingen väntan. Det är fortfarande sant.
              </p>
              <p>
                Men M4K Gang visade mig vad som händer när gruppdynamiken faktiskt
                fungerar. Inte för att vi var perfekt organiserade från start, vi
                hade ingen tydlig rollfördelning i början. Det som fungerade var att
                vi köpte in oss på samma mål och att kommunikationen var rak.
              </p>
              <p>
                Det konkreta resultatet: problem löstes snabbare kollektivt än de
                hade gjort individuellt. En kollega löste ett GCS backend path-problem som
                hade blockat mig. Jag hade redan löst Terraform state-problem som
                andra i gruppen ännu inte stött på. Den typen av parallelism, där
                man löser varandras problem innan de ens uppkommer går inte att
                replikera när man jobbar ensam.
              </p>
              <p>
                Det förändrar inte att jag föredrar solo-arbete för djupt fokuserat
                tekniskt arbete. Men det har justerat min syn på vad ett bra team
                faktiskt tillför: inte fler händer på samma problem, utan fler
                perspektiv som löser olika problem samtidigt.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* ── SEKTION 03 ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--accent)]/60 tracking-widest uppercase mb-4">// 03</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Bredden kostade djupet
            </h2>
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-[1.8]">
              <p>
                Tempot i kursen var högt. På tio veckor gick vi igenom Docker,
                Kubernetes, Terraform, GCP, GitHub Actions, Trivy, OPA Gatekeeper,
                Cosign, Grafana, PromQL och SRE-principer. Det är en imponerande
                bredd för tio veckor.
              </p>
              <p>
                Priset är djupet. Kubernetes är ett eget universum, vi rörde vid
                ytan. Terraform har koncept kring moduler, remote state och
                workspace-hantering som vi bara skrapat på. PromQL och
                observability-design är ämnen man kan lägga år på.
              </p>
              <p>
                Det är inte en kritik mot kursen, det är en konsekvens av vad
                man väljer att prioritera. Bredden ger en bild av hela landskapet.
                Nu vet jag vad jag inte kan, vilket är mer värdefullt än att inte
                veta vad man missar.
              </p>
              <p>
                Det jag vill gå djupare i: penetrationstestning mot Kubernetes-miljöer,
                avancerad PromQL och alerting-design, och Terraform i större skala
                med moduler och multi-environment-setup. Det finns en tydlig riktning
                framåt.
              </p>
            </div>
          </section>
        </SectionReveal>

        {/* ── SEKTION 04 ── */}
        <SectionReveal>
          <section className="mx-auto max-w-[760px] mb-20">
            <p className="font-mono text-xs text-[var(--accent)]/60 tracking-widest uppercase mb-4">// 04</p>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
              Samma person, annat filter
            </h2>
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-[1.8]">
              <p>
                I vecka 1 visste jag inte vad Docker var. Hade aldrig hört talas om
                det. Säkerhet för mig var att inte committa lösenord till GitHub,
                och sedan tänka vidare på något annat.
              </p>
              <p>
                Nu ser jag ett system annorlunda. När jag tittar på en applikation
                tänker jag: vilken basimage körs det på, är den uppdaterad, kör den
                som root? Vad händer om det finns en sårbarhet i ett beroende,
                finns det en pipeline som fångar det, eller rullar man blind?
                Hur ser CI/CD ut, vad är branch protection-reglerna, vad triggar
                en deploy?
              </p>
              <p>
                Det är inte paranoia. Det är ett filter som sitter kvar efter att
                jag sett konkret vad avsaknad av de frågorna leder till, 1486
                sårbarheter i en image jag trodde var okey, ett Terraform-state
                som gick ur sync efter en partial apply, en Kubernetes-pod i
                CrashLoopBackOff för att ingen satt minneslimiter.
              </p>
              <p>
                Operation Lockdown adderade ytterligare ett lager: att ha gått igenom
                en applikation som angripare, hittat command injection, följt
                attackkedjan till RCE, plockat upp ett läckt SECRET_KEY och byggt
                en session forgery till admin-åtkomst, förändrar hur man ser på
                kod man skriver själv. Man börjar tänka på vad en angripare skulle
                leta efter, inte bara vad applikationen ska göra.
              </p>
            </div>
            <Callout>
              Det räcker inte att bygga något som fungerar.
              Det måste fungera även när någon försöker få det att inte göra det.
            </Callout>
          </section>
        </SectionReveal>

        {/* ── AVSLUTNING ── */}
        <SectionReveal>
          <div className="mx-auto max-w-4xl mb-20">
            <GlassCard className="p-8 md:p-12">
              <p className="font-mono text-xs text-[var(--accent)]/60 tracking-widest uppercase mb-5">// FIN</p>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-100 mb-8">
                Det här är en start, inte ett slut
              </h2>
              <div className="space-y-6 text-gray-300 text-base md:text-lg leading-[1.8] max-w-[680px]">
                <p>
                  DevSecOps-kursen gav mig ett ramverk för att tänka på system som
                  helheter, inte applikation, infrastruktur och säkerhet som separata
                  lager, utan som en integrerad pipeline där varje beslut påverkar
                  alla delar.
                </p>
                <p>
                  Verktygen är utbytbara. Kubernetes ersätts av något annat om tio år.
                  Terraform likaså. Det som inte är utbytbart är förmågan att förstå
                  varför ett system ser ut som det gör, vad avvägningarna är, och var
                  det är sårbart.
                </p>
                <p className="text-gray-100 font-medium">
                  Det är det jag tar med mig.
                </p>
              </div>
            </GlassCard>
          </div>
        </SectionReveal>

        {/* ── FOOTER ── */}
        <SectionReveal>
          <div className="mx-auto max-w-[760px] border-t border-white/5 pt-4">
            <p className="font-mono text-xs text-gray-600">
              ~/.devsecops/mattej — Individuell reflektion, DevSecOps 2026, Chas Academy
            </p>
          </div>
        </SectionReveal>

      </div>
    </PageTransition>
  )
}
