import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Lab() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Mitt labb</h1>
        <p className="mt-4 text-[var(--text-muted)]">Verktygen bakom arbetet</p>
      </SectionReveal>
    </PageTransition>
  )
}
