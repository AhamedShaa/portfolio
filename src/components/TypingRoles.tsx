import { useEffect, useState } from 'react'

/** Types and deletes each role in turn, with a blinking bar cursor (as on the reference). */
export default function TypingRoles({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (reduced) return
    const full = roles[i % roles.length]
    let delay = deleting ? 40 : 80
    if (!deleting && text === full) delay = 1800
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true)
      else if (deleting && text === '') {
        setDeleting(false)
        setI((n) => n + 1)
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, roles, reduced])

  return (
    <span className="flex items-center gap-2">
      <span aria-hidden>{reduced ? roles[0] : text}</span>
      <span aria-hidden className="inline-block h-7 w-0.5 animate-pulse rounded-full bg-primary" />
      <span className="sr-only">{roles.join(', ')}</span>
    </span>
  )
}
