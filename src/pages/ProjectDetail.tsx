import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Github, Lightbulb, MessageCircle, Package, Play, TrendingUp, ExternalLink } from 'lucide-react'
import { projects, getProject } from '../data/projects'
import { profile } from '../data/profile'
import { ProjectCover } from '../components/ProjectCard'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFound from './NotFound'
import type { Project } from '../data/types'

/** Structured data for a case study: a CreativeWork, plus a VideoObject when it has a demo video. */
function projectJsonLd(p: Project) {
  const url = `${profile.siteUrl}/projects/${p.slug}`
  const author = { '@type': 'Person', name: profile.name, url: profile.siteUrl }
  const graph: object[] = [
    { '@type': 'CreativeWork', name: p.title, description: p.summary, url, author, keywords: p.stack.join(', '), ...(p.links.github && { codeRepository: p.links.github }) },
  ]
  const m = p.media
  if (m?.demo) {
    const [min, sec] = (m.duration ?? '0:00').split(':')
    graph.push({
      '@type': 'VideoObject',
      name: `${p.shortName} demo`,
      description: p.summary,
      thumbnailUrl: m.poster ? profile.siteUrl + m.poster : `${profile.siteUrl}/og-image.jpg`,
      contentUrl: profile.siteUrl + m.demo,
      uploadDate: '2026-12-01',
      duration: `PT${Number(min)}M${Number(sec)}S`,
      creator: author,
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

function DemoFrame({ project }: { project: Project }) {
  const m = project.media
  const shot = m?.screenshots?.[0]
  return (
    <div className="demo-frame">
      <div className="demo-frame-bar" aria-hidden><span /><span /><span /></div>
      <div className="relative aspect-video bg-[hsl(var(--ink))]">
        {m?.demo ? (
          <video key={m.demo} className="h-full w-full" src={m.demo} poster={m.poster} controls playsInline preload="metadata">
            Your browser cannot play this video.
          </video>
        ) : shot ? (
          <img src={shot} alt={`${project.title} screenshot`} className="h-full w-full bg-white object-contain" />
        ) : (
          <div className="h-full w-full"><ProjectCover project={project} large /></div>
        )}
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  usePageTitle(project?.shortName, project?.summary, project && projectJsonLd(project))
  if (!project) return <NotFound />

  const idx = projects.indexOf(project)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  const { links, media } = project
  const extraShots = media?.screenshots?.slice(media.demo ? 0 : 1) ?? []

  return (
    <div className="pb-24 pt-28">
      <article className="container mx-auto max-w-6xl px-6" aria-labelledby="project-title">
        <Link to="/projects" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" />All projects
        </Link>

        <header className="mb-8 max-w-3xl animate-fade-in-up">
          <p className="mb-3 text-sm font-semibold text-primary">{project.tagline}</p>
          <h1 id="project-title" className="mb-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{project.title}</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        </header>

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-10 lg:col-span-8">
            <DemoFrame key={project.slug} project={project} />

            {extraShots.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {extraShots.map((s) => (
                  <li key={s} className="demo-frame overflow-hidden">
                    <a href={s} target="_blank" rel="noopener noreferrer"><img src={s} alt="" loading="lazy" className="aspect-video w-full bg-white object-cover object-top" /></a>
                  </li>
                ))}
              </ul>
            )}

            <section aria-labelledby="the-problem">
              <h2 id="the-problem" className="mb-3 text-xl font-bold tracking-tight">The problem</h2>
              <p className="text-lg leading-relaxed text-foreground/90">{project.problem}</p>
            </section>

            <section aria-labelledby="how-it-works">
              <h2 id="how-it-works" className="mb-5 text-xl font-bold tracking-tight">How it works</h2>
              <ol className="case-steps">
                {project.howItWorks.map((s) => <li key={s}>{s}</li>)}
              </ol>
            </section>

            <section aria-labelledby="under-the-hood">
              <h2 id="under-the-hood" className="mb-4 text-xl font-bold tracking-tight">Under the hood</h2>
              <ul className="space-y-3">
                {project.underTheHood.map((s) => (
                  <li key={s} className="flex items-start gap-3 leading-relaxed text-foreground/90">
                    <span className="mt-1 shrink-0 rounded-full bg-primary/10 p-0.5 text-primary" aria-hidden><Check className="h-3.5 w-3.5" /></span>
                    {s}
                  </li>
                ))}
              </ul>
            </section>

            {project.metrics && (
              <section aria-labelledby="results">
                <h2 id="results" className="mb-4 text-xl font-bold tracking-tight">Results</h2>
                <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="card-glass rounded-xl p-4">
                      <dd className="text-gradient text-xl font-bold leading-tight">{m.value}</dd>
                      <dt className="mt-1.5 text-xs leading-snug text-muted-foreground">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <section className="case-outcome case-outcome--learned" aria-labelledby="learned">
              <span className="case-outcome-icon"><Lightbulb className="h-5 w-5" /></span>
              <div>
                <h2 id="learned" className="mb-1 text-sm font-semibold text-[rgb(180,120,5)]">What I learned</h2>
                <p className="leading-relaxed text-foreground/90">{project.learned}</p>
              </div>
            </section>

            <section className="case-outcome" aria-labelledby="the-outcome">
              <span className="case-outcome-icon"><TrendingUp className="h-5 w-5" /></span>
              <div>
                <h2 id="the-outcome" className="mb-1 text-sm font-semibold text-primary">Outcome</h2>
                <p className="text-lg font-semibold leading-snug">{project.outcome}</p>
              </div>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <div className="about-profile">
              <dl className="space-y-4 text-sm">
                <div><dt className="mb-1 text-muted-foreground">Type</dt><dd className="font-semibold">{project.categories.join(', ')}</dd></div>
                {project.status && <div><dt className="mb-1 text-muted-foreground">Status</dt><dd className="inline-flex items-center gap-1.5 font-semibold"><span className={`h-2 w-2 rounded-full ${/deployed/i.test(project.status) ? "bg-green-500" : "bg-amber-500"}`} aria-hidden />{project.status}</dd></div>}
                <div>
                  <dt className="mb-1 text-muted-foreground">Demo</dt>
                  <dd className="inline-flex items-center gap-1.5 font-semibold">
                    {media?.demo ? (<><Play className="h-3.5 w-3.5 fill-current text-primary" />Full recording{media.duration ? `, ${media.duration}` : ''}</>) : media?.screenshots ? 'Screenshots' : project.status ? 'Notebooks & results on GitHub' : 'Walkthrough on request'}
                  </dd>
                </div>
                <div>
                  <dt className="mb-2 text-muted-foreground">Source code</dt>
                  <dd className="space-y-1.5">
                    {(links.extra ?? (links.github ? [{ label: 'GitHub repository', url: links.github }] : [])).map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-primary hover:underline">
                        <Github className="h-4 w-4" />{l.label}
                      </a>
                    ))}
                    {links.npm && (
                      <a href={links.npm} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-primary hover:underline"><Package className="h-4 w-4" />npm package</a>
                    )}
                    {links.live && (
                      <a href={links.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold text-primary hover:underline"><ExternalLink className="h-4 w-4" />Live demo</a>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="mb-2 text-muted-foreground">Stack</dt>
                  <dd><ul className="flex flex-wrap gap-1.5">{project.stack.map((t) => <li key={t} className="project-chip">{t}</li>)}</ul></dd>
                </div>
              </dl>
              <div className="mt-6 space-y-2.5">
                <Link to="/#contact" className="btn-hero h-10 w-full px-4">Discuss a similar role or project</Link>
                <a href={profile.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-base h-10 w-full border border-border bg-white/60 px-4 py-2 hover:bg-gradient-primary hover:text-white">
                  <MessageCircle className="mr-2 h-4 w-4" />WhatsApp me
                </a>
              </div>
            </div>
          </aside>
        </div>

        <nav className="mt-16 grid gap-4 sm:grid-cols-2" aria-label="More projects">
          <Link to={`/projects/${prev.slug}`} className="project-nav group">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />Previous</span>
            <span className="font-semibold leading-snug">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="project-nav project-nav--next group">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">Next<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
            <span className="font-semibold leading-snug">{next.title}</span>
          </Link>
        </nav>
      </article>
    </div>
  )
}
