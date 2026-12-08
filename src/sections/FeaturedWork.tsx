import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { featuredProjects, projects } from '../data/projects'

export default function FeaturedWork() {
  return (
    <section id="work" className="relative py-24" aria-labelledby="projects-heading">
      <div className="container mx-auto px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            label="Selected work"
            title="Projects I designed and built"
            gradient={['designed', 'and', 'built']}
            id="projects-heading"
            align="left"
            className="mb-12 max-w-2xl"
            subtitle="A healthcare platform deployed to staging, ongoing research, and an agent built for a national challenge. Each has a full case study: the problem, how it works, what I measured and what I learned."
          />
          <Reveal className="mb-12 shrink-0 self-start md:self-auto">
            <Link to="/projects" className="btn-base group h-10 border border-border bg-white/60 px-4 py-2 hover:bg-gradient-primary hover:text-white">
              All {projects.length} projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 100} className={i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12 text-center">
          <Link to="/projects" className="btn-hero group h-12 px-8">
            View all projects <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">AI agents, RAG and search, LLM evaluation, cloud and analytics, filterable by type.</p>
        </Reveal>
      </div>
    </section>
  )
}
