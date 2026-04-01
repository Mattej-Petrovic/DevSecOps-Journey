import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Journey() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Min resa</h1>
        <p className="mt-4 text-[var(--text-muted)]">Vecka för vecka genom kursen</p>
      </SectionReveal>
    </PageTransition>
  )
}
