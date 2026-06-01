import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
  alternate?: boolean
}

export function Section({ id, children, className = '', alternate = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 ${alternate ? 'bg-warm-sand bg-[#CEB298]' : 'bg-surface'} ${className}`}
    >
      {children}
    </section>
  )
}
