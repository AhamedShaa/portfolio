import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/**
 * Section label + big heading with the word-by-word mask reveal used on the reference.
 * Words listed in `gradient` get the blue gradient.
 */
export default function SectionHeading({
  label, title, gradient = [], id, subtitle, bar = false, align = 'center', className = '', after,
}: {
  label: string; title: string; gradient?: string[]; id?: string; subtitle?: ReactNode; bar?: boolean
  align?: 'center' | 'left'; className?: string; after?: ReactNode
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  const words = title.split(' ')
  return (
    <div ref={ref} className={`reveal ${inView ? 'reveal-visible' : ''} ${align === 'center' ? 'mx-auto text-center' : ''} mb-14 ${className}`}>
      <span className="section-label mb-3">{label}</span>
      <h2 id={id} className="mb-4 font-display text-4xl font-bold lg:text-5xl">
        <span className={inView ? 'mask-in' : ''}>
          {words.map((w, i) => (
            <span key={i}>
              <span className="mask-word">
                <span className={`mask-word-inner ${gradient.includes(w) ? 'text-gradient' : ''}`} style={{ ['--i' as string]: i }}>{w}</span>
              </span>
              {i < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      </h2>
      {bar && <div className={`heading-bar mx-auto h-1 w-16 rounded-full bg-gradient-primary ${inView ? 'is-in' : ''}`} />}
      {subtitle && <p className={`text-lg text-muted-foreground ${align === 'center' ? 'mx-auto max-w-2xl' : ''}`}>{subtitle}</p>}
      {after}
    </div>
  )
}
