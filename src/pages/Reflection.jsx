import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Reflection() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="text-3xl font-semibold text-[var(--text-primary)]">Slutreflektion</h1>
        <p className="mt-4 text-[var(--text-muted)]">11 veckor — sammanfattat</p>
      </SectionReveal>
    </PageTransition>
  )
}
