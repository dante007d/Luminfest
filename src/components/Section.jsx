import { cn } from '../lib/cn.js'
import { SectionContext, TONES } from '../lib/section.js'
import Container from './Container.jsx'

export default function Section({ id, tone = 'cream', className, containerClassName, children }) {
  const t = TONES[tone]
  const light = tone === 'cream'
  return (
    <SectionContext value={{ id, tone }}>
      <section
        id={id}
        aria-labelledby={id ? `${id}-title` : undefined}
        className={cn(
          'relative isolate overflow-x-clip py-20 sm:py-24',
          light ? 'bg-cream bg-grid-light border-y border-ink/8' : 'bg-dark bg-grid-dark',
          t.body,
          t.ring,
          className,
        )}
      >
        <Container className={containerClassName}>{children}</Container>
      </section>
    </SectionContext>
  )
}
