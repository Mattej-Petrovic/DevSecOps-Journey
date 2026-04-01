import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Incident() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Incidentrespons &amp; Post-mortem</h1>
        <p className="mt-4 text-[var(--text-muted)]">Kursmål 11</p>
      </SectionReveal>
    </PageTransition>
  )
}
