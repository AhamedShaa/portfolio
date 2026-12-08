import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import { navItems } from './Header'
import { profile } from '../data/profile'

export default function Footer() {
  const { contact } = profile
  return (
    <footer className="site-footer relative z-10">
      <div className="container mx-auto grid gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1.2fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            {profile.availability}: AI agents, RAG and search systems, LLM evaluation and fine-tuning.
          </p>
          <div className="mt-5 flex gap-2">
            {[
              { href: contact.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: contact.github, label: 'GitHub', Icon: Github },
              { href: `mailto:${contact.email}`, label: 'Email', Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 transition-colors hover:border-primary hover:bg-primary hover:text-white">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Navigate</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navItems.map((n) => (
              <li key={n.to}><Link to={n.to} className="transition-colors hover:text-white">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 text-primary-glow" /><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 text-primary-glow" /><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">{contact.phone}</a></li>
            <li className="flex items-center gap-2.5"><MapPin className="h-4 w-4 text-primary-glow" />{profile.location}</li>
          </ul>
        </div>
      </div>
      <div className="site-footer-bottom">
        <div className="container mx-auto flex flex-col gap-2 px-6 py-5 text-xs sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />Open to hire · Junior roles, internships & freelance</span>
        </div>
      </div>
    </footer>
  )
}
