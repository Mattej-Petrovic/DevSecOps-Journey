import PageTransition from '../components/PageTransition'
import SectionReveal from '../components/SectionReveal'

export default function Home() {
  return (
    <PageTransition>
      <SectionReveal>
        <h1 className="font-mono text-3xl text-[var(--accent)]">~/.devsecops/mattej</h1>
        <p className="mt-4 text-[var(--text-muted)]">11 veckor DevSecOps — Individuell reflektion</p>
      </SectionReveal>
    </PageTransition>
  )
}
