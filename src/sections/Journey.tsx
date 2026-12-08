import { useState } from 'react'
import { Award, Briefcase, Calendar, ChevronDown, ExternalLink, GraduationCap, MapPin, Trophy } from 'lucide-react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { allCertifications, certifications, journey } from '../data/journey'

export default function Journey() {
  const experience = journey.filter((j) => j.kind === 'work' || j.kind === 'milestone')
  const education = journey.filter((j) => j.kind === 'education')
  const [showAll, setShowAll] = useState(false)
  const groups = [...new Set(allCertifications.map((c) => c.group ?? 'Other'))]

  return (
    <section id="journey" className="relative py-24" aria-labelledby="journey-heading">
      <div className="container mx-auto px-6">
        <SectionHeading
          label="Journey"
          title="Experience & milestones"
          gradient={['milestones']}
          id="journey-heading"
          subtitle="Where I have worked, what I have built, and how I got here."
        />

        <div className="mx-auto mb-20 max-w-7xl space-y-5">
          {experience.map((e, i) => {
            const KindIcon = e.kind === 'work' ? Briefcase : Trophy
            return (
              <Reveal key={e.title} delay={i * 100}>
                <div className="card-glass rounded-lg p-6 sm:p-7">
                  <div className="mb-5">
                    <h3 className="mb-0.5 text-lg font-bold sm:text-xl">{e.title}</h3>
                    <p className="mb-3 text-base font-semibold text-primary">{e.org}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground sm:text-sm">
                      <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-primary" />{e.date}</span>
                      {e.location && <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-primary" />{e.location}</span>}
                      <span className="flex items-center gap-1.5"><KindIcon className="h-3.5 w-3.5 text-primary" />{e.kind === 'work' ? 'Work experience' : 'Project milestone'}</span>
                    </div>
                  </div>
                  {e.points && (
                    <div className="mb-5 space-y-2.5">
                      <h4 className="text-sm font-semibold text-foreground">{e.kind === 'work' ? 'Key responsibilities' : 'Highlights'}</h4>
                      {e.points.map((p) => (
                        <div key={p} className="flex items-start gap-2.5">
                          <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <p className="text-sm leading-relaxed text-muted-foreground">{p}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {e.tags && (
                    <div className="space-y-2.5">
                      <h4 className="text-sm font-semibold text-foreground">{e.kind === 'work' ? 'Skills used' : 'Technologies'}</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {e.tags.map((t) => (
                          <span key={t} className="inline-flex items-center rounded-full border border-primary/30 px-2.5 py-0.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {e.link && (
                    <Link to={e.link} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                      View the case study <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        <div className="mb-20">
          <Reveal className="mb-10 text-center">
            <h3 className="font-display text-3xl font-bold"><span className="text-gradient">Education</span></h3>
          </Reveal>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {education.map((e, i) => (
              <Reveal key={e.title} delay={i * 100}>
                <div className="card-glass h-full rounded-lg p-8 text-center">
                  <div className="mb-4 flex justify-center"><GraduationCap className="h-8 w-8 text-primary" /></div>
                  <h4 className="mb-2 text-xl font-bold">{e.title}</h4>
                  <p className="mb-2 font-semibold text-primary">{e.org}</p>
                  <p className="text-muted-foreground">{e.location} • {e.date}</p>
                  {e.points && (
                    <ul className="mt-4 space-y-1.5 text-sm text-muted-foreground">
                      {e.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <Reveal className="mb-10 text-center">
            <h3 className="font-display text-3xl font-bold"><span className="text-gradient">Certifications</span></h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {certifications.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 80}>
                <div className="card-glass flex h-full flex-col items-center rounded-lg p-6 text-center">
                  <span className="mb-4 inline-flex items-center rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">{c.topic}</span>
                  <h4 className="mb-2 font-semibold text-foreground">{c.title}</h4>
                  <p className="mb-2 text-sm text-muted-foreground">{c.org}</p>
                  <p className="text-sm font-medium text-primary">{c.date}</p>
                  {c.link && (
                    <a href={c.link} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-primary hover:underline">
                      <Award className="h-3.5 w-3.5" /> Verify credential
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="all-certifications" className="btn-outline-primary h-11 px-6">
              {showAll ? 'Show fewer' : `Show all ${allCertifications.length} certifications`}
              <ChevronDown className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showAll && (
            <div id="all-certifications" className="mt-10 grid animate-fade-in-up gap-6 md:grid-cols-2">
              {groups.map((g) => {
                const items = allCertifications.filter((c) => (c.group ?? 'Other') === g)
                return (
                  <div key={g} className="about-spec">
                    <h4 className="mb-3 flex items-center justify-between gap-2 font-semibold text-foreground">
                      {g}<span className="project-chip">{items.length}</span>
                    </h4>
                    <ul className="divide-y divide-border/60">
                      {items.map((c) => (
                        <li key={c.title} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                          <div className="min-w-0">
                            <p className="font-medium leading-snug text-foreground">{c.title}</p>
                            <p className="text-xs text-muted-foreground">{c.org} · {c.date}</p>
                          </div>
                          {c.link && (
                            <a href={c.link} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${c.title}`} className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline">
                              <Award className="h-3.5 w-3.5" />Verify
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
