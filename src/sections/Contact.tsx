import { useState, type FormEvent } from 'react'
import { CheckCircle2, Linkedin, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

/** Set VITE_WEB3FORMS_KEY in .env to deliver the form to your inbox. Without it the form opens the visitor's email app. */
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

type Fields = { name: string; email: string; subject: string; message: string; website: string }
const empty: Fields = { name: '', email: '', subject: '', message: '', website: '' }

export default function Contact() {
  const { contact } = profile
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }))

  const validate = () => {
    const e: typeof errors = {}
    if (!f.name.trim()) e.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email.'
    if (!f.subject.trim()) e.subject = 'Please add a subject.'
    if (f.message.trim().length < 10) e.message = 'Please write a short message (10+ characters).'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    if (f.website) return // honeypot: bots fill hidden field
    if (!validate()) return

    if (!WEB3FORMS_KEY) {
      const body = `${f.message}\n\n— ${f.name} (${f.email})`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(body)}`
      return
    }
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, name: f.name, email: f.email, subject: `Portfolio: ${f.subject}`, message: f.message, botcheck: '' }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setF(empty)
    } catch {
      setStatus('error')
    }
  }

  const direct = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
    { label: 'WhatsApp', value: contact.phone, href: contact.whatsapp, Icon: Phone },
    { label: 'Location', value: profile.location, Icon: MapPin },
  ]

  const field = (id: keyof Fields, label: string, props: { type?: string; placeholder: string; autoComplete?: string }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium leading-none" htmlFor={id}>{label}</label>
      <input id={id} name={id} className="field" value={f[id]} onChange={set(id)} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `${id}-err` : undefined} required {...props} />
      {errors[id] && <p id={`${id}-err`} className="text-xs text-red-600">{errors[id]}</p>}
    </div>
  )

  return (
    <section id="contact" className="relative py-24" aria-labelledby="contact-heading">
      <div className="container mx-auto px-6">
        <SectionHeading
          label="Contact"
          title="Let's build together"
          gradient={['together']}
          id="contact-heading"
          className="max-w-3xl"
          subtitle="Hiring for a junior AI/ML role, offering an internship, or scoping a freelance AI project? Send a short note and I will reply quickly."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-5">
            <Reveal>
              <div className="card-glass rounded-lg p-6">
                <h3 className="mb-5 font-display text-lg font-semibold">Direct contact</h3>
                <div className="space-y-2">
                  {direct.map(({ label, value, href, Icon }) => {
                    const inner = (
                      <>
                        <div className="rounded-lg border border-primary/20 bg-primary/10 p-2 transition-transform duration-300 group-hover:scale-110"><Icon className="h-4 w-4 text-primary" /></div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium transition-colors group-hover:text-primary">{label}</p>
                          <p className="break-words text-sm text-muted-foreground">{value}</p>
                        </div>
                      </>
                    )
                    const cls = 'group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted'
                    return href ? (
                      <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={cls}>{inner}</a>
                    ) : (
                      <div key={label} className={cls}>{inner}</div>
                    )
                  })}
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="card-glass rounded-lg p-6">
                <h3 className="mb-3 font-display text-lg font-semibold">Prefer LinkedIn?</h3>
                <p className="mb-4 text-sm text-muted-foreground">Connect for roles, collaborations and project inquiries.</p>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn-hero h-10 w-full px-4">
                  <Linkedin className="mr-2 h-4 w-4" />Connect on LinkedIn
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={80} className="lg:col-span-2">
            <div className="card-glass rounded-lg p-6 sm:p-8">
              <h3 className="mb-6 font-display text-xl font-semibold">Role / project inquiry</h3>
              {status === 'sent' ? (
                <div className="flex flex-col items-center gap-3 py-12 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                  <p className="text-lg font-semibold">Thanks, your message is on its way.</p>
                  <p className="text-sm text-muted-foreground">I’ll reply within 24 hours.</p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-outline-primary mt-2 h-10 px-5">Send another</button>
                </div>
              ) : (
                <form className="space-y-5" noValidate onSubmit={onSubmit}>
                  <div className="grid gap-4 md:grid-cols-2">
                    {field('name', 'Name', { placeholder: 'Your name', autoComplete: 'name' })}
                    {field('email', 'Email', { type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
                  </div>
                  {field('subject', 'Subject', { placeholder: 'Role, internship, or project brief' })}
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="message">Message</label>
                    <textarea id="message" name="message" rows={6} className="field" placeholder="Tell me about the role or project, timeline and goals..."
                      value={f.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} required />
                    {errors.message && <p id="message-err" className="text-xs text-red-600">{errors.message}</p>}
                  </div>
                  <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
                    <label htmlFor="website">Website</label>
                    <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
                  </div>
                  <button type="submit" disabled={status === 'sending'} className="btn-hero h-11 w-full px-6 sm:w-auto">
                    {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    {status === 'sending' ? 'Sending…' : 'Send inquiry'}
                  </button>
                  {status === 'error' && (
                    <p className="text-sm text-red-600">Something went wrong. Please email me directly at {contact.email}.</p>
                  )}
                  <p className="text-xs text-muted-foreground">I reply within 24 hours, usually sooner.</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
