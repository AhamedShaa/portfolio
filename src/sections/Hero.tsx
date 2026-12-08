import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Brain, Download, Github, Linkedin, Mail, Network, Phone, Search, type LucideIcon } from 'lucide-react'
import TypingRoles from '../components/TypingRoles'
import BrandIcon from '../components/BrandIcon'
import { profile } from '../data/profile'
import { getProject } from '../data/projects'

/** Badges orbiting the photo. `icon` = lucide icon, otherwise a brand logo by name. */
const badges: { label: string; icon?: LucideIcon }[] = [
  { label: 'Agentic AI', icon: Bot },
  { label: 'Multi-Agent', icon: Network },
  { label: 'RAG / LLM', icon: Brain },
  { label: 'Hybrid Search', icon: Search },
  { label: 'LangGraph' },
  { label: 'Hugging Face' },
  { label: 'AWS' },
  { label: 'Docker' },
  { label: 'FastAPI' },
  { label: 'Python' },
]

/** Same ellipse positions as the reference (10 points, starting at the top). */
const orbit = badges.map((_, i) => {
  const a = (i / badges.length) * Math.PI * 2 - Math.PI / 2
  return { left: 50 + 46.6 * Math.cos(a), top: 50 + 49 * Math.sin(a) }
})

const statColors = ['hsl(var(--primary))', 'rgb(85, 74, 207)', 'rgb(225, 162, 5)']

function Photo() {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div className="grid h-full w-full place-items-center bg-gradient-primary text-6xl font-extrabold tracking-tight text-white">AA</div>
  ) : (
    <img
      src={profile.photo}
      alt={`${profile.name}, ${profile.title}`}
      {...{ fetchpriority: 'high' }}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-[center_50%] transition-transform duration-700 hover:scale-[1.04]"
    />
  )
}

function Badge({ label, icon: Icon, delay }: { label: string; icon?: LucideIcon; delay: number }) {
  return (
    <div className="hero-skill-badge flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-semibold sm:text-xs" style={{ animationDelay: `${delay}s` }}>
      {Icon ? <Icon className="lucide h-3.5 w-3.5 shrink-0" /> : <BrandIcon name={label} size={14} />}
      <span>{label}</span>
    </div>
  )
}

export default function Hero() {
  const { contact } = profile
  const [maskIn, setMaskIn] = useState(false)
  useEffect(() => {
    const t = requestAnimationFrame(() => setMaskIn(true))
    return () => cancelAnimationFrame(t)
  }, [])

  const recent = profile.recentWork.map(getProject).filter((p): p is NonNullable<typeof p> => !!p)
  const shortName: Record<string, string> = {
    'kapruka-shopping-agent': 'Kapruka AI Agent',
    'remedi-chronic-care': 'Remedi Care',
    'agentic-unlearning-sbu': 'Agentic Unlearning research',
    'prime-lands-rag': 'Prime Lands RAG',
  }
  const words = ['Hi,', 'I’m', ...profile.name.split(' ')]

  return (
    <section id="hero" className="relative flex min-h-screen items-center justify-center overflow-x-clip pb-12 pt-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="min-w-0 animate-fade-in-up space-y-6">
            <div className="hero-availability inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              {profile.availability}
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
                <span className={maskIn ? 'mask-in' : ''} style={{ ['--mask-delay' as string]: '150ms' }}>
                  {words.map((w, i) => (
                    <span key={i}>
                      <span className="mask-word">
                        <span className={`mask-word-inner ${i >= 2 ? 'text-gradient' : ''}`} style={{ ['--i' as string]: i }}>{w}</span>
                      </span>{' '}
                    </span>
                  ))}
                </span>
              </h1>
              <p className="flex h-10 items-center text-xl font-semibold text-primary lg:text-2xl">
                <TypingRoles roles={profile.roles} />
              </p>
            </div>

            <div className="max-w-xl space-y-4">
              <p className="text-base leading-relaxed text-muted-foreground lg:text-lg">
                I build <strong className="font-semibold text-foreground">LLM applications beyond the notebook</strong>:{' '}
                <span className="font-medium text-foreground">AI agents</span> that use tools,{' '}
                <span className="font-medium text-foreground">RAG pipelines</span> that answer from your data, and the{' '}
                <span className="font-medium text-foreground">evaluation</span> to check they are right. I care about the boring parts too:
                validation in code, caching, Docker and AWS.
              </p>
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted-foreground">
                <span>Recent work:</span>
                {recent.map((p, i) => (
                  <span key={p.slug} className="inline-flex items-center gap-1.5">
                    <Link to={`/projects/${p.slug}`} className="font-semibold text-foreground underline decoration-primary/30 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary">
                      {shortName[p.slug] ?? p.title}
                    </Link>
                    {i < recent.length - 1 && <span>·</span>}
                  </span>
                ))}
              </p>
            </div>

            <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-hero btn-hire-pulse group h-11 px-6">
                Hire Me <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a href={profile.resumePath} download className="btn-outline-primary h-11 px-6">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {[
                { href: contact.linkedin, label: 'LinkedIn profile', Icon: Linkedin },
                { href: contact.github, label: 'GitHub profile', Icon: Github },
                { href: `mailto:${contact.email}`, label: 'Send an email', Icon: Mail },
                { href: contact.whatsapp, label: 'Chat on WhatsApp', Icon: Phone },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label} className="icon-ring p-2.5">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
              <div className="mx-2 hidden h-5 w-px bg-border sm:block" />
              <dl className="flex gap-6 text-sm">
                {profile.stats.map((s, i) => (
                  <div key={s.label} className="flex flex-col-reverse items-center">
                    <dt className="text-xs text-muted-foreground">{s.short}</dt>
                    <dd className="text-lg font-bold" style={{ color: statColors[i] }}>{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex animate-slide-in-right flex-col items-center lg:items-end">
            <div className="relative h-[280px] w-[280px] sm:h-[420px] sm:w-[420px]">
              <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 sm:h-[280px] sm:w-[280px]">
                <div className="hero-photo-glow absolute -inset-5 rounded-full opacity-25 blur-2xl" />
                <div className="hero-photo-ring absolute -inset-[2px] rounded-full" />
                <div className="hero-photo-frame absolute inset-[3px] overflow-hidden rounded-full bg-[#c8c8c8]">
                  <Photo />
                </div>
              </div>
              <div className="hidden sm:block">
                {badges.map((b, i) => (
                  <div key={b.label} className="absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${orbit[i].left}%`, top: `${orbit[i].top}%` }}>
                    <Badge label={b.label} icon={b.icon} delay={i * 0.25} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex max-w-sm flex-wrap justify-center gap-2 sm:hidden">
              {badges.map((b, i) => <Badge key={b.label} label={b.label} icon={b.icon} delay={i * 0.25} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
