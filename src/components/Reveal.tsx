import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Fades/blurs children in when they scroll into view (same effect as the reference's .reveal). */
export default function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' }) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <Tag ref={ref as never} className={`reveal ${inView ? 'reveal-visible' : ''} ${className}`} style={{ ['--reveal-delay' as string]: `${delay}ms` }}>
      {children}
    </Tag>
  )
}
