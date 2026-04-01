import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function SRE() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">SRE i praktiken</h1>
        <p className="mt-4 text-[var(--text-muted)]">Kursmål 4</p>
      </SectionReveal>
    </PageTransition>
  )
}
