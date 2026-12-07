import { cn } from '../lib/cn.js'
import { useSection, useTone } from '../lib/section.js'
import ScrambleText from './anim/ScrambleText.jsx'

export default function SectionHeading({
  kicker,
  title,
  note,
  intro,
  align = 'left',
  wide = false,
  className,
  children,
}) {
  const { id, tone } = useSection()
  const t = useTone()
  const center = align === 'center'
  return (
    <div className={cn(wide ? 'max-w-5xl' : 'max-w-3xl', center && 'mx-auto text-center', className)}>
      {kicker && (
        <p className={cn('kicker flex items-center gap-2', center && 'justify-center', tone === 'cream' ? 'text-blue' : 'text-blue-light')}>
          <span aria-hidden="true" className={cn('inline-block h-2 w-2 rounded-full', tone === 'cream' ? 'bg-blue' : 'bg-blue-light')} />
          <ScrambleText text={kicker} />
        </p>
      )}
      <div className={cn('mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2', center && 'justify-center')}>
        <h2
          id={id ? `${id}-title` : undefined}
          className={cn('text-balance font-sans text-4xl font-black tracking-tight sm:text-5xl', t.heading)}
        >
          {title}
        </h2>
        {note && (
          <span
            className={cn(
              'rounded-full px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider',
              tone === 'cream' ? 'bg-ink/8 text-ink' : 'bg-white/10 text-blue-light',
            )}
          >
            {note}
          </span>
        )}
      </div>
      {intro && <p className={cn('mt-4 max-w-3xl text-lg leading-relaxed', t.body, center && 'mx-auto')}>{intro}</p>}
      {children}
    </div>
  )
}
