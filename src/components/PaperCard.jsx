import { cn } from '../lib/cn.js'

const SURFACES = {
  paper: 'border border-ink/10 bg-paper-light text-ink shadow-sm',
  cream: 'border border-ink/10 bg-cream text-ink shadow-sm',
  dark: 'border border-white/10 bg-dark-panel/90 text-cream backdrop-blur-md shadow-xl',
}

/**
 * Clean architectural bento card with subtle lift on hover.
 */
export default function PaperCard({
  as: Tag = 'div',
  surface = 'paper',
  className,
  style,
  innerClassName,
  children,
  ...rest
}) {
  return (
    <Tag style={style} className={cn('tilt relative rounded-2xl', className)} {...rest}>
      <div className={cn('h-full rounded-2xl p-6 sm:p-7', SURFACES[surface], innerClassName)}>{children}</div>
    </Tag>
  )
}
