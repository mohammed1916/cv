// Each attack adds damage until the next attack overrides it. The gap between consecutive
// attacks is capped by the duration; the last attack always adds the full duration.

// Visual limit (labelled): the timeline draws one row per attack, so the trace accepts at most 30 attacks.
// The official range allows up to 10,000 attacks.
export const VISUAL_LIMIT = 30

export const phases = [
  { id: 'start', label: 'Start', description: 'With no attacks there is no damage. Otherwise start the total at zero.' },
  { id: 'gap', label: 'Gap to next', description: 'Add the smaller of the duration and the gap to the next attack, because the next attack resets the poison.' },
  { id: 'tail', label: 'Last attack', description: 'The final attack has no successor, so it adds the full duration.' },
  { id: 'done', label: 'Complete', description: 'Return the total poisoned time.' },
]

// Official constraints: 1 <= timeSeries.length <= 10,000; 0 <= timeSeries[i], duration <= 10,000,000;
// timeSeries is sorted in non-decreasing order.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"timeSeries":[1,4],"duration":2}.')
  }
  const { timeSeries, duration } = data ?? {}
  if (!Array.isArray(timeSeries) || !timeSeries.every(Number.isInteger)) throw new Error('timeSeries must be an array of integers.')
  if (timeSeries.length < 1 || timeSeries.length > 10000) throw new Error('timeSeries must have between 1 and 10,000 values.')
  if (!timeSeries.every(value => value >= 0 && value <= 10000000)) throw new Error('Each attack time must be between 0 and 10,000,000.')
  for (let i = 1; i < timeSeries.length; i++) {
    if (timeSeries[i] < timeSeries[i - 1]) throw new Error('timeSeries must be sorted in non-decreasing order.')
  }
  if (!Number.isInteger(duration) || duration < 0 || duration > 10000000) throw new Error('duration must be an integer from 0 to 10,000,000.')
  return { timeSeries, duration }
}

export function buildTrace({ timeSeries, duration }) {
  if (timeSeries.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT} attacks; the solver itself accepts up to 10,000.`)
  }
  const frames = []
  const segments = []
  let total = 0
  const push = fields => frames.push({ why: '', compare: null, ...fields, total, segments: segments.map(segment => ({ ...segment })) })

  if (timeSeries.length === 0) {
    push({ phase: 'done', activeLine: 2, i: null, gap: null,
      why: 'There are no attacks, so there is nothing to poison. The answer is 0 and the function returns right away.',
      message: 'No attacks: 0 damage.' })
    return { input: { timeSeries, duration }, result: 0, frames }
  }

  push({ phase: 'start', activeLine: 3, i: null, gap: null,
    why: `We do this step and repeat it for each attack gap until the last attack is reached, then add the final full duration. Start the total at 0 for ${timeSeries.length} attack${timeSeries.length === 1 ? '' : 's'} of ${duration} seconds.`,
    message: `Start the total at 0 for ${timeSeries.length} attack${timeSeries.length === 1 ? '' : 's'} of ${duration} seconds.` })

  for (let i = 0; i < timeSeries.length - 1; i++) {
    const gap = timeSeries[i + 1] - timeSeries[i]
    const counted = Math.min(duration, gap)
    total += counted
    segments.push({ index: i, start: timeSeries[i], counted, end: timeSeries[i] + duration })
    push({ phase: 'gap', activeLine: 5, i, gap, counted, next: timeSeries[i + 1],
      why: `The next attack at ${timeSeries[i + 1]} resets the poison, so this attack can only count up to the gap. The gap is ${gap} and the duration is ${duration}, so ${counted} second${counted === 1 ? '' : 's'} count here.`,
      compare: { left: { label: 'Gap to next attack', value: gap }, right: { label: 'Duration', value: duration }, op: gap < duration ? '<' : '≥', verdict: `The smaller value, ${counted}, is added.` },
      message: `Attack at ${timeSeries[i]}, next at ${timeSeries[i + 1]}: gap ${gap}, so ${counted} new second${counted === 1 ? '' : 's'} are poisoned. Total ${total}.` })
  }

  const last = timeSeries.length - 1
  total += duration
  segments.push({ index: last, start: timeSeries[last], counted: duration, end: timeSeries[last] + duration })
  push({ phase: 'tail', activeLine: 6, i: last, gap: null, counted: duration,
    why: `The loop stops here because the last attack has no next attack to reset it. It always adds the full ${duration} seconds, so the total becomes ${total}.`,
    message: `Last attack at ${timeSeries[last]} adds the full ${duration}. Total ${total}.` })
  push({ phase: 'done', activeLine: 6, i: null, gap: null,
    why: `All gaps and the last attack are counted, so the total poisoned time is ${total}.`,
    message: `Done. Total poisoned time is ${total}.` })
  return { input: { timeSeries, duration }, result: total, frames }
}

export const code = [
  'FUNCTION findPoisonedDuration(timeSeries, duration)',
  '  IF timeSeries is empty THEN RETURN 0',
  '  total ← 0',
  '  FOR i FROM 0 TO length − 2',
  '    total ← total + MIN(duration, timeSeries[i+1] − timeSeries[i])',
  '  RETURN total + duration',
]

export const python = `def find_poisoned_duration(time_series, duration):
    if not time_series:
        return 0
    total = 0
    for i in range(len(time_series) - 1):
        total += min(duration, time_series[i + 1] - time_series[i])
    return total + duration`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7 }
