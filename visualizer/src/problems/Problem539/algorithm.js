// Convert each "HH:MM" to minutes after midnight, sort, take the smallest adjacent gap, then also check the
// wrap-around gap from the last time through midnight to the first. Official constraints (verified against the local
// raw statement): 2 to 20000 time points, each in the "HH:MM" format.

// Visual limit only: the solver has no such limit.
export const VISUAL_LIMIT = 24

const DAY = 1440
const TIME = /^([01]\d|2[0-3]):([0-5]\d)$/

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the input times, and let the best gap start at infinity.' },
  { id: 'convert', label: 'Convert', description: 'Turn each HH:MM into minutes after midnight, HH × 60 + MM.' },
  { id: 'sort', label: 'Sort', description: 'Sort the minutes so that neighbours are the closest candidates.' },
  { id: 'compare', label: 'Compare pair', description: 'Measure the gap between two neighbouring times and keep the smallest.' },
  { id: 'wrap', label: 'Wrap', description: 'The clock is circular, so check the gap from the last time through midnight to the first.' },
  { id: 'done', label: 'Complete', description: 'Return the smallest gap found.' },
]

export function parseInput(text) {
  let times
  try {
    times = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the times as a JSON array of "HH:MM" strings, such as ["23:59","00:00"].')
  }
  if (!Array.isArray(times)) throw new Error('Input must be an array of time strings.')
  if (times.length < 2) throw new Error('Official constraint: at least two time points are needed.')
  if (times.length > 20000) throw new Error('Official constraint: at most 20000 time points.')
  for (const time of times) {
    if (typeof time !== 'string' || !TIME.test(time)) throw new Error(`"${time}" is not in the HH:MM format, from 00:00 to 23:59.`)
  }
  if (times.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this page animates at most ${VISUAL_LIMIT} time points. The solver has no such limit.`)
  }
  return times
}

export function buildTrace(times) {
  const frames = []
  const snap = fields => frames.push({
    times: [...times],
    minutes: null,
    sorted: false,
    i: null,
    diff: null,
    best: null,
    wrap: null,
    result: null,
    ...fields,
  })
  const finite = value => (Number.isFinite(value) ? value : null)

  snap({ phase: 'init', activeLine: 1, message: `Start with ${times.length} time points.` })

  const minutes = times.map(time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3)))
  snap({ phase: 'convert', activeLine: 2, minutes: [...minutes], message: `Minutes after midnight: ${minutes.join(', ')}.` })

  minutes.sort((a, b) => a - b)
  snap({ phase: 'sort', activeLine: 3, minutes: [...minutes], sorted: true, message: `Sorted minutes: ${minutes.join(', ')}.` })

  let best = Infinity
  snap({ phase: 'init', activeLine: 4, minutes: [...minutes], sorted: true, best: null, message: 'best starts at infinity, so the first gap always improves it.' })

  for (let i = 0; i < minutes.length - 1; i++) {
    snap({ phase: 'compare', activeLine: 5, minutes: [...minutes], sorted: true, i, best: finite(best),
      message: `Compare neighbours ${minutes[i]} and ${minutes[i + 1]}.` })
    const diff = minutes[i + 1] - minutes[i]
    best = Math.min(best, diff)
    snap({ phase: 'compare', activeLine: 6, minutes: [...minutes], sorted: true, i, diff, best: finite(best),
      message: `Gap ${minutes[i + 1]} − ${minutes[i]} = ${diff}, so best is ${best}.` })
  }

  const first = minutes[0]
  const last = minutes[minutes.length - 1]
  const wrap = DAY - last + first
  best = Math.min(best, wrap)
  snap({ phase: 'wrap', activeLine: 7, minutes: [...minutes], sorted: true, wrap, best: finite(best),
    message: `Wrap-around: ${DAY} − ${last} + ${first} = ${wrap}, so best is ${best}.` })

  snap({ phase: 'done', activeLine: 8, minutes: [...minutes], sorted: true, wrap, best: finite(best), result: best,
    message: `Done. The minimum difference is ${best} minutes.` })
  return { input: times, result: best, frames }
}

export const code = [
  'FUNCTION findMinDifference(timePoints)',
  '  minutes ← each "HH:MM" as HH × 60 + MM',
  '  SORT minutes ascending',
  '  best ← infinity',
  '  FOR i FROM 0 TO length(minutes) − 2',
  '    best ← MIN(best, minutes[i+1] − minutes[i])',
  '  best ← MIN(best, 1440 − last + first)   // wrap past midnight',
  '  RETURN best',
]

export const python = `def findMinDifference(timePoints):
    minutes = [int(t[:2]) * 60 + int(t[3:]) for t in timePoints]
    minutes.sort()
    best = float('inf')
    for i in range(len(minutes) - 1):
        best = min(best, minutes[i + 1] - minutes[i])
    best = min(best, 1440 - minutes[-1] + minutes[0])
    return best`

// Pseudocode line -> Python line (one for one).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
