export const BRUTAL_CARD =
  'bg-surface border-2 border-ink rounded-2xl shadow-brutal'

export const BRUTAL_CARD_SM =
  'bg-surface border-2 border-ink rounded-2xl shadow-brutal-sm'

export const PILL_PRIMARY =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-primary px-6 py-3 font-body font-bold text-surface shadow-brutal transition-all duration-200 ease-out motion-reduce:transition-none hover:bg-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50 disabled:cursor-not-allowed'

export const PILL_INK =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3 font-body font-bold text-surface shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none hover:bg-primary hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50 disabled:cursor-not-allowed'

export const PILL_SURFACE =
  'inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-surface px-5 py-2.5 font-body font-bold text-ink shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none hover:bg-accent-alt hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-50 disabled:cursor-not-allowed'

export const PILL_CHIP = (active, tone = 'teal') =>
  [
    'inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-ink px-4 py-2 font-body text-sm font-bold shadow-brutal-sm transition-all duration-200 ease-out motion-reduce:transition-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
    active
      ? tone === 'coral'
        ? 'bg-primary text-surface'
        : 'bg-accent text-ink'
      : 'bg-surface text-ink hover:bg-accent-alt',
  ].join(' ')

export const BRUTAL_INPUT =
  'w-full rounded-xl border-2 border-ink bg-surface px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-background disabled:text-muted'

export const COLOR_SWATCH_CLASS = {
  maroon: 'bg-merch-maroon',
  'ink black': 'bg-merch-ink',
  black: 'bg-merch-ink',
  cream: 'bg-merch-cream',
  white: 'bg-merch-white',
  coral: 'bg-merch-coral',
  teal: 'bg-merch-teal',
  yellow: 'bg-yellow',
  lavender: 'bg-lavender',
  orange: 'bg-orange',
  green: 'bg-green',
  purple: 'bg-lavender',
  magenta: 'bg-coral-red',
}
