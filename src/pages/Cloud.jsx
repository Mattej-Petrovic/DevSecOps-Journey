import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Cloud() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Molnarkitektur — Min bedömning</h1>
        <p className="mt-4 text-[var(--text-muted)]">Kursmål 10</p>
      </SectionReveal>
    </PageTransition>
  )
}
