import { Bot, Brain, Cloud, Code, Database, Search, Server, Wrench, type LucideIcon } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

const icons: Record<string, LucideIcon> = {
  'AI & Machine Learning': Brain,
  'Agents & LLM Frameworks': Bot,
  'Search & Retrieval': Search,
  Languages: Code,
  'Cloud (AWS)': Cloud,
  Databases: Database,
  'Backend & Web': Server,
  'Tools & DevOps': Wrench,
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24" aria-labelledby="skills-heading">
      <div className="container mx-auto px-6">
        <SectionHeading
          label="Stack"
          title="Technical skills"
          gradient={['skills']}
          id="skills-heading"
          subtitle="The tools I use to design, build, evaluate and deploy AI systems."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.name] ?? Code
            return (
              <Reveal key={g.name} delay={(i % 4) * 70}>
                <div className="card-glass h-full rounded-lg p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="rounded-lg border border-primary/20 bg-primary/10 p-2"><Icon className="h-4 w-4 text-primary" /></div>
                    <h3 className="text-base font-bold">{g.name}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <span key={s} className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-xs font-medium text-foreground transition-all duration-300 hover:scale-105 hover:border-primary/40">{s}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
