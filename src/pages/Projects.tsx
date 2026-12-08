import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'
import type { Category } from '../data/types'
import { usePageTitle } from '../hooks/usePageTitle'

const ORDER: Category[] = ['AI Agents', 'RAG & Search', 'LLM Fine-tuning & Evaluation', 'Cloud & MLOps', 'Data & Analytics', 'Automation']

export default function Projects() {
  usePageTitle('Projects', `${projects.length} AI/ML projects: agents, RAG and search, LLM evaluation, cloud and analytics.`)
  const [active, setActive] = useState<Category | 'All'>('All')

  const counts = useMemo(() => {
    const c = new Map<Category, number>()
    projects.forEach((p) => p.categories.forEach((cat) => c.set(cat, (c.get(cat) ?? 0) + 1)))
    return c
  }, [])
  const filters = ORDER.filter((c) => counts.get(c))
  const shown = active === 'All' ? projects : projects.filter((p) => p.categories.includes(active))

  return (
    <div className="pb-24 pt-32">
      <div className="container mx-auto px-6">
        <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" />Back to portfolio
        </Link>
        <header className="mb-10 max-w-3xl">
          <h1 className="mb-4 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
            <span className="mask-in">
              {['Projects', 'and', 'case', 'studies'].map((w, i) => (
                <span key={w}>
                  <span className="mask-word"><span className={`mask-word-inner ${i > 0 ? 'text-gradient' : ''}`} style={{ ['--i' as string]: i }}>{w}</span></span>{i < 3 ? ' ' : ''}
                </span>
              ))}
            </span>
          </h1>
          <p className="text-lg text-muted-foreground">
            {projects.length} builds across AI agents, RAG and search, LLM evaluation, cloud, analytics and automation. Every project has its source on GitHub;
            open one for the full case study.
          </p>
        </header>

        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {(['All', ...filters] as const).map((f) => (
            <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)} className={`filter-chip ${active === f ? 'filter-chip--active' : ''}`}>
              {f}
              <span className="filter-chip-count">{f === 'All' ? projects.length : counts.get(f)}</span>
            </button>
          ))}
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((p, i) => (
            <li key={`${active}-${p.slug}`} className="project-enter" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
