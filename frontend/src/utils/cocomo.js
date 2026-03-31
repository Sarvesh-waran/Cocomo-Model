// Basic COCOMO Model Constants
export const COCOMO_CONSTANTS = {
  ORGANIC:       { a: 2.4,  b: 1.05, c: 2.5, d: 0.38 },
  SEMI_DETACHED: { a: 3.0,  b: 1.12, c: 2.5, d: 0.35 },
  EMBEDDED:      { a: 3.6,  b: 1.20, c: 2.5, d: 0.32 },
}

export const COST_PER_PM = 8000

/**
 * Calculate Basic COCOMO estimates
 * @param {string} type  - ORGANIC | SEMI_DETACHED | EMBEDDED
 * @param {number} kloc  - Thousands of Lines of Code
 * @returns {{ effort, devTime, teamSize, cost }}
 */
export function calcCocomo(type, kloc) {
  const key = type.toUpperCase().replace(/-/g,'_').replace(/ /g,'_')
  const { a, b, c, d } = COCOMO_CONSTANTS[key] || COCOMO_CONSTANTS.ORGANIC

  const effort   = parseFloat((a * Math.pow(kloc, b)).toFixed(2))
  const devTime  = parseFloat((c * Math.pow(effort, d)).toFixed(2))
  const teamSize = Math.ceil(effort / devTime)
  const cost     = Math.round(effort * COST_PER_PM)

  return { effort, devTime, teamSize, cost }
}

export const PROJECT_TYPES = ['ORGANIC', 'SEMI_DETACHED', 'EMBEDDED']
export const STATUS_OPTIONS = ['ON_TRACK', 'DELAYED', 'COMPLETED', 'GOING_AHEAD']

export const STATUS_LABELS = {
  ON_TRACK:    'On Track',
  DELAYED:     'Delayed',
  COMPLETED:   'Completed',
  GOING_AHEAD: 'Going Ahead',
}

export const TYPE_LABELS = {
  ORGANIC:       'Organic',
  SEMI_DETACHED: 'Semi-Detached',
  EMBEDDED:      'Embedded',
}

export function formatCurrency(val) {
  if (val >= 1_000_000) return `$${(val / 1_000_000).toFixed(2)}M`
  if (val >= 1_000)     return `$${(val / 1_000).toFixed(1)}K`
  return `$${val}`
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

export function statusColor(status) {
  const s = (status || '').toUpperCase().replace(/ /g,'_')
  switch (s) {
    case 'ON_TRACK':  return 'badge-success'
    case 'DELAYED':   return 'badge-danger'
    case 'COMPLETED': return 'badge-info'
    default:          return 'badge-info'
  }
}

export function progressBarColor(status) {
  const s = (status || '').toUpperCase().replace(/ /g,'_')
  switch (s) {
    case 'ON_TRACK':  return '#4f46e5'
    case 'DELAYED':   return '#ef4444'
    case 'COMPLETED': return '#22c55e'
    default:          return '#4f46e5'
  }
}
