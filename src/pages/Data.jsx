import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Data() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Data &amp; Statistik</h1>
        <p className="mt-4 text-[var(--text-muted)]">Siffrorna bakom 11 veckor</p>
      </SectionReveal>
    </PageTransition>
  )
}
