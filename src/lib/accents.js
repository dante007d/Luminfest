/*
 * The accent colours used across LuminaFest pillars, events and showcases.
 */
export const ACCENTS = {
  red: {
    text: 'text-red-bright',
    textOnDark: 'text-ember',
    bg: 'bg-red-bright',
    on: 'text-cream',
    btn: 'btn-red',
    hex: '#be123c',
  },
  blue: {
    text: 'text-blue',
    textOnDark: 'text-blue-light',
    bg: 'bg-blue',
    on: 'text-cream',
    btn: 'btn-blue',
    hex: '#0369a1',
  },
  gold: {
    text: 'text-gold-deep',
    textOnDark: 'text-gold-light',
    bg: 'bg-gold',
    on: 'text-ink',
    btn: 'btn-gold',
    hex: '#f59e0b',
  },
  purple: {
    text: 'text-purple',
    textOnDark: 'text-purple-light',
    bg: 'bg-purple',
    on: 'text-cream',
    btn: 'btn-purple',
    hex: '#6d28d9',
  },
  green: {
    text: 'text-green',
    textOnDark: 'text-green-light',
    bg: 'bg-green',
    on: 'text-cream',
    btn: 'btn-green',
    hex: '#047857',
  },
}

export const ACCENT_CYCLE = ['red', 'gold', 'green', 'blue', 'purple']

export function accent(name) {
  return ACCENTS[name] ?? ACCENTS.red
}
