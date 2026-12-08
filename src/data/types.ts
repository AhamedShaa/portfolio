export type Category =
  | 'AI Agents'
  | 'RAG & Search'
  | 'LLM Fine-tuning & Evaluation'
  | 'Cloud & MLOps'
  | 'Data & Analytics'
  | 'Automation'

export interface Metric {
  label: string
  value: string
}

export interface Project {
  slug: string
  /** Short name for covers and inline links */
  shortName: string
  title: string
  /** Short label shown above the title, e.g. "Agentic AI · E-commerce" */
  tagline: string
  categories: Category[]
  /** e.g. 'Ongoing research'; shown as the card badge and in the sidebar */
  status?: string
  /** 1–2 sentence card summary */
  summary: string
  problem: string
  /** Numbered "How it works" steps */
  howItWorks: string[]
  /** Engineering decisions worth showing off */
  underTheHood: string[]
  /** Headline numbers, if the project has them */
  metrics?: Metric[]
  /** What you took away from building it — important for an early-career portfolio */
  learned: string
  outcome: string
  stack: string[]
  links: { github?: string; live?: string; npm?: string; report?: string; /** Extra repos, e.g. a multi-repo series */ extra?: { label: string; url: string }[] }
  /** Files under public/media/projects/<slug>/. Leave empty until media exists. */
  media?: {
    preview?: string // short muted loop for cards
    demo?: string // full recording with controls
    poster?: string
    duration?: string // e.g. "1:24"
    screenshots?: string[]
  }
}

export interface JourneyItem {
  kind: 'education' | 'work' | 'certification' | 'milestone'
  title: string
  org: string
  date: string
  location?: string
  points?: string[]
  /** Chips under a journey card, e.g. tools used */
  tags?: string[]
  /** Certification topic chip */
  topic?: string
  /** Group heading in the full certifications list */
  group?: string
  link?: string
}

export interface SkillGroup {
  name: string
  items: string[]
}

export interface Capability {
  title: string
  description: string
  bullets: string[]
  projectSlug: string
}
