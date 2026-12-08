import Reveal from './Reveal'
import BrandIcon from './BrandIcon'
import { marquee } from '../data/skills'

export default function Marquee() {
  const half = (hidden: boolean) =>
    marquee.map((t) => (
      <li key={`${t}-${hidden}`} className="skills-marquee-item" aria-hidden={hidden || undefined}>
        <BrandIcon name={t} size={34} brand />
        <span className="skills-marquee-label">{t}</span>
      </li>
    ))
  return (
    <section className="relative overflow-hidden py-12 sm:py-14" aria-labelledby="stack-heading">
      <Reveal className="container mx-auto mb-8 px-6 text-center">
        <span className="section-label mb-3">Stack</span>
        <h2 id="stack-heading" className="font-display text-3xl font-bold text-foreground sm:text-4xl">Tools I build with</h2>
      </Reveal>
      <Reveal delay={120}>
        <div className="skills-marquee relative">
          <ul className="skills-marquee-track">
            {half(false)}
            {half(true)}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
