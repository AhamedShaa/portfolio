import { BarChart3, Bot, Cloud, Download, Github, Linkedin, Search, ShieldCheck, Target, Rocket } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

const principleIcons = [Target, ShieldCheck, Rocket]

const glance = [
  { k: 'Role', v: profile.title },
  { k: 'Focus', v: 'AI agents, RAG & LLM evaluation' },
  { k: 'Built', v: '14 projects, 1 deployed to staging' },
  { k: 'Education', v: 'Master of Business Analytics (University of Colombo) · BSc Maths & Statistics (Peradeniya)' },
  { k: 'Based in', v: profile.location },
  { k: 'Available for', v: 'Junior roles, internships & freelance' },
]

const specs = [
  { title: 'Agentic AI', Icon: Bot, items: ['LangGraph state machines', 'MCP servers & tool calling', 'Guardrails & validation in code'] },
  { title: 'RAG & Search', Icon: Search, items: ['Hybrid dense + sparse retrieval', 'ColBERT & cross-encoder reranking', 'Qdrant, Weaviate, Pinecone'] },
  { title: 'LLMs & Evaluation', Icon: BarChart3, items: ['LoRA / QLoRA fine-tuning', 'Recall, MRR, LLM-as-judge', 'Cost & latency analysis'] },
  { title: 'Cloud & MLOps', Icon: Cloud, items: ['AWS Lambda, S3, SQS, Bedrock', 'Docker & Terraform', 'MLflow, monitoring'] },
]

export default function About() {
  const { contact } = profile
  return (
    <section id="about" className="relative py-24" aria-labelledby="about-heading">
      <div className="container mx-auto px-6">
        <SectionHeading label="About" title="AI engineer who measures what he builds" gradient={['measures']} id="about-heading" bar className="max-w-4xl" />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-foreground lg:text-xl">
                AI/ML engineer with a <span className="font-semibold text-primary">BSc in Mathematics & Statistics</span> and a{' '}
                <span className="font-semibold text-primary">Master’s in Business Analytics</span> in progress at the University of Colombo. I design and build LLM applications and
                back every design choice with numbers.
              </p>
              {profile.about.map((p, i) => (
                <p key={i} className="leading-relaxed text-muted-foreground">{p}</p>
              ))}
            </div>
            <ul className="grid gap-4 sm:grid-cols-3">
              {profile.principles.map((p, i) => {
                const Icon = principleIcons[i]
                return (
                  <li key={p.title} className="about-principle">
                    <Icon className="mb-3 h-5 w-5 text-primary" />
                    <h3 className="mb-1 font-semibold text-foreground">{p.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <aside className="about-profile" aria-label="Profile summary">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">At a glance</p>
              <dl className="divide-y divide-border">
                {glance.map((g) => (
                  <div key={g.k} className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="shrink-0 text-sm text-muted-foreground">{g.k}</dt>
                    <dd className="text-right text-sm font-semibold text-foreground">{g.v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={profile.resumePath} download className="btn-hero h-10 flex-1 px-4"><Download className="h-4 w-4" />Resume</a>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn-base h-10 flex-1 border border-primary/40 bg-white px-4 text-primary hover:bg-primary/5"><Linkedin className="h-4 w-4" />LinkedIn</a>
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn-base h-10 flex-1 border border-primary/40 bg-white px-4 text-primary hover:bg-primary/5"><Github className="h-4 w-4" />GitHub</a>
              </div>
            </aside>
          </Reveal>
        </div>

        <Reveal className="mt-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Core specializations</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map(({ title, Icon, items }) => (
              <li key={title} className="about-spec">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="service-icon !h-9 !w-9"><Icon className="h-4 w-4" /></span>
                  <h4 className="font-semibold text-foreground">{title}</h4>
                </div>
                <ul className="space-y-1.5">
                  {items.map((it) => <li key={it} className="text-sm text-muted-foreground">{it}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
