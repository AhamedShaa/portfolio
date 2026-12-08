import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, BarChart3, Bot, Brain, Clapperboard, Cloud, FlaskConical, Gift, Github, HeartPulse, Play, Scale, Search, ShoppingBag, Users, type LucideIcon } from 'lucide-react'
import type { Category, Project } from '../data/types'

const icons: Record<string, LucideIcon> = {
  'remedi-chronic-care': HeartPulse,
  'kapruka-shopping-agent': ShoppingBag,
  'prime-lands-rag': Search,
  'financial-qa-rag-vs-finetune': Brain,
  'qdrant-hybrid-search': Search,
  'aws-serverless-series': Cloud,
  'ecowear-d3-dashboard': BarChart3,
  'atliq-grands-analysis': BarChart3,
  'medicore-nl2sql': BarChart3,
  'hr-multi-agent': Users,
  'kapruka-gift-concierge': Gift,
  'legal-assistant': Scale,
  'ai-image-video-generator': Clapperboard,
  'agentic-unlearning-sbu': FlaskConical,
}

const toneFor = (c: Category) =>
  c === 'AI Agents' ? 'agents' : c === 'RAG & Search' ? 'saas' : c === 'LLM Fine-tuning & Evaluation' ? 'voice' : 'ml'

export function ProjectCover({ project, large = false }: { project: Project; large?: boolean }) {
  const Icon = icons[project.slug] ?? Bot
  return (
    <div className="project-cover transition-transform duration-700 group-hover:scale-[1.04]" data-tone={toneFor(project.categories[0])} aria-hidden>
      <span className="project-cover-icon"><Icon className="h-7 w-7" /></span>
      <span className="project-cover-name" style={large ? { fontSize: 'clamp(2rem, 5vw, 3.25rem)' } : undefined}>{project.shortName}</span>
    </div>
  )
}

/** Muted looping preview that only plays while on screen. */
function PreviewVideo({ project }: { project: Project }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    // Respect reduced-motion and data-saver: keep the poster still
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!v || saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" poster={project.media?.poster}
      muted loop playsInline preload="none" disablePictureInPicture aria-label={`${project.title} demo preview`}>
      <source src={project.media!.preview} type="video/mp4" />
    </video>
  )
}

export default function ProjectCard({ project }: { project: Project }) {
  const hasVideo = !!project.media?.preview
  const shot = project.media?.screenshots?.[0]
  const shown = project.stack.slice(0, 4)
  const more = project.stack.length - shown.length
  return (
    <Link to={`/projects/${project.slug}`} className="project-card group">
      <div className="project-card-cover">
        {hasVideo ? (
          <PreviewVideo key={project.slug} project={project} />
        ) : shot ? (
          <img src={shot} alt="" loading="lazy" className="h-full w-full bg-white object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <ProjectCover project={project} />
        )}
        <span className="project-card-status">
          {hasVideo ? (<><Play className="h-3 w-3 fill-current" />Demo {project.media?.duration}</>) : project.status ? (<><FlaskConical className="h-3 w-3" />{project.status}</>) : project.links.github ? (<><Github className="h-3 w-3" />Open source</>) : 'Walkthrough on request'}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 lg:p-6">
        <p className="text-xs font-semibold text-primary">{project.tagline}</p>
        <h3 className="text-lg font-bold tracking-tight text-foreground">{project.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-2" aria-label="Technologies">
          {shown.map((t) => <li key={t} className="project-chip">{t}</li>)}
          {more > 0 && <li className="project-chip project-chip--more">+{more}</li>}
        </ul>
        <span className="project-card-cta">
          View case study <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  )
}
