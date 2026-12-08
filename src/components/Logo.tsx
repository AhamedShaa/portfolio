import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <linearGradient id="logoTile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2463eb" />
          <stop offset="1" stopColor="#554acf" />
        </linearGradient>
        <linearGradient id="logoGloss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill="url(#logoTile)" />
      <rect width="48" height="48" rx="12" fill="url(#logoGloss)" />
      <text x="24" y="31" textAnchor="middle" fontFamily="DM Sans Variable, DM Sans, sans-serif" fontWeight="800" fontSize="19" fill="#fff" letterSpacing="-0.5">aa</text>
    </svg>
  )
}

export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
      <span className="transition-transform duration-300 group-hover:scale-105"><LogoMark /></span>
      <span className="leading-tight">
        <span className={`block text-[15px] font-extrabold tracking-[-0.03em] transition-colors group-hover:text-primary ${dark ? 'text-white' : 'text-foreground'}`}>
          {profile.name}
        </span>
        <span className={`text-[11px] tracking-wide ${dark ? 'site-footer-dim' : 'text-muted-foreground'}`}>{profile.title}</span>
      </span>
    </Link>
  )
}
