import { Link } from 'react-router-dom'
import { ArrowRight, BarChart3, Bot, Check, Download, MessageCircle, Search } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { capabilities } from '../data/skills'
import { getProject } from '../data/projects'
import { profile } from '../data/profile'

const icons = [Bot, Search, BarChart3, MessageCircle]

export default function Capabilities() {
  return (
    <section id="services" className="relative py-24" aria-labelledby="services-heading">
      <div className="container mx-auto px-6">
        <SectionHeading
          label="What I can build"
          title="AI that does real work"
          gradient={['real', 'work']}
          id="services-heading"
          className="max-w-2xl"
          subtitle="Four kinds of systems I design and build. Each one links to a project where I have already done it."
        />

        <ul className="grid gap-5 md:grid-cols-2">
          {capabilities.map((c, i) => {
            const Icon = icons[i]
            const proof = getProject(c.projectSlug)
            return (
              <Reveal as="li" key={c.title} delay={i * 80}>
                <article className="service-card group">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="service-icon"><Icon className="h-5 w-5" /></span>
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground/70">0{i + 1}</span>
                  </div>
                  <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground">{c.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                  <ul className="mb-6 flex-1 space-y-2">
                    {c.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-foreground/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{b}
                      </li>
                    ))}
                  </ul>
                  {proof && (
                    <Link to={`/projects/${proof.slug}`} className="service-proof">
                      <span className="text-muted-foreground">See it in</span>
                      <span className="font-semibold text-foreground transition-colors group-hover:text-primary">{proof.shortName}</span>
                      <ArrowRight className="ml-auto h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </article>
              </Reveal>
            )
          })}
        </ul>

        <Reveal className="mt-12">
          <div className="cta-band">
            <div className="relative max-w-xl space-y-3">
              <h3 className="text-2xl font-bold tracking-tight text-white lg:text-3xl">Looking for someone who ships AI, not just demos?</h3>
              <p className="text-white/75">Tell me about the role or the problem. I’ll reply with how I would approach it.</p>
              <ul className="flex flex-wrap gap-2 pt-1" aria-label="Ways to work together">
                <li className="cta-chip">Junior AI/ML roles</li>
                <li className="cta-chip">Internships</li>
                <li className="cta-chip">Freelance projects</li>
              </ul>
            </div>
            <div className="relative flex shrink-0 flex-col gap-3 sm:flex-row">
              <Link to="/#contact" className="btn-base group h-11 bg-white px-8 font-semibold text-primary hover:bg-white/90">
                Start a conversation <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={profile.resumePath} download className="btn-base h-11 border border-white/40 bg-transparent px-8 text-white hover:bg-white/10">
                <Download className="mr-2 h-4 w-4" />Resume
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
