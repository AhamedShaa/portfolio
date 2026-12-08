import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { profile } from '../data/profile'

export const navItems = [
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
  { label: 'Services', to: '/#services' },
  { label: 'Journey', to: '/#journey' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="site-header fixed left-0 right-0 top-0 z-50" data-scrolled={scrolled || open}>
      <nav className="container mx-auto px-6 py-3.5" aria-label="Primary">
        <div className="flex items-center justify-between">
          <Logo />

          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="nav-link text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a href={profile.resumePath} download className="btn-base h-9 px-3 text-muted-foreground hover:bg-gradient-primary hover:text-white">
              <Download className="mr-1.5 h-4 w-4" /> Resume
            </a>
            <a href={profile.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-hero h-9 px-3">
              Hire Me
            </a>
          </div>

          <button
            type="button"
            className="-mr-2 rounded-md p-2 text-foreground lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div id="mobile-nav" className="flex flex-col gap-1 pb-3 pt-4 lg:hidden">
            {navItems.map((n) => (
              <Link key={n.to} to={n.to} className="rounded-md px-2 py-2.5 font-medium text-foreground hover:bg-primary/5 hover:text-primary">
                {n.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <a href={profile.resumePath} download className="btn-outline-primary h-10">
                <Download className="h-4 w-4" /> Resume
              </a>
              <a href={profile.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-hero h-10">Hire Me</a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
