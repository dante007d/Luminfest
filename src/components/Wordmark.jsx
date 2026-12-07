import { cn } from '../lib/cn.js'

function PrismIcon({ className }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false" className={className} fill="none">
      <polygon points="18,2 34,18 18,34 2,18" fill="currentColor" opacity="0.2" />
      <polygon points="18,5 23,14 31,18 23,22 18,31 13,22 5,18 13,14" fill="currentColor" />
    </svg>
  )
}

export default function Wordmark({ subtitle = 'Nov 14–16 · Summit', className, size = 'md' }) {
  const big = size === 'lg'
  return (
    <span className={cn('inline-flex items-center gap-2 leading-none', className)}>
      <span className="sr-only">LuminaFest</span>
      <span
        aria-hidden="true"
        className={cn(
          'flex items-center font-sans font-black tracking-tight',
          big ? 'text-4xl sm:text-5xl' : 'text-lg sm:text-xl',
        )}
      >
        LUMINA
        <PrismIcon className={cn('mx-1 text-blue-light', big ? 'size-8' : 'size-4')} />
        FEST
      </span>
      {subtitle && (
        <span
          aria-hidden="true"
          className={cn(
            'hidden border-l border-current/25 pl-2 font-mono text-[0.65rem] font-semibold uppercase tracking-widest opacity-75 sm:inline',
          )}
        >
          {subtitle}
        </span>
      )}
    </span>
  )
}
