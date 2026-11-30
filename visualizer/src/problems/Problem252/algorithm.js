// Sort by start time. If any two meetings overlap, some neighbouring pair in sorted order
// overlaps, so comparing each meeting with the previous one is enough.
export const phases = [
  { id: 'init', label: 'Sort', description: 'Sort the meetings by start time so that overlaps can only occur between neighbours.' },
  { id: 'compare', label: 'Compare', description: 'Check whether the current meeting starts before the previous one ends.' },
  { id: 'conflict', label: 'Conflict', description: 'The current meeting starts before the previous one ends, so both cannot be attended.' },
  { id: 'done', label: 'Complete', description: 'Return whether every meeting can be attended.' },
]

// Visual limits: the input is a JSON array of [start, end] pairs of non-negative integers with
// start < end. The official count and value limits are not enforced here (unverified).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of [start, end] pairs, for example [[0,30],[5,10]].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be an array.')
  value.forEach((pair, index) => {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger) || pair[0] < 0) {
      throw new Error(`Meeting ${index + 1} must be [start, end] with non-negative integers.`)
    }
    if (pair[0] >= pair[1]) throw new Error(`Meeting ${index + 1} must start before it ends.`)
  })
  return value
}

export function buildTrace(meetings) {
  const sorted = meetings.map(([start, end]) => [start, end]).sort((a, b) => a[0] - b[0])
  const frames = []
  const push = fields => frames.push({ index: null, verdict: null, why: null, compare: null, ...fields, sorted: sorted.map(pair => [...pair]) })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every neighbouring pair has been checked, or an overlap is found. First the meetings are sorted by start time, so ${sorted.length} meeting(s) are in order.`,
    message: `Sort ${sorted.length} meeting(s) by start time.` })
  for (let index = 1; index < sorted.length; index++) {
    const previous = sorted[index - 1]
    const current = sorted[index]
    const overlaps = current[0] < previous[1]
    const compare = { left: { label: 'Next start', value: current[0] }, right: { label: 'Previous end', value: previous[1] }, op: overlaps ? '<' : '>=',
      verdict: overlaps ? 'Starts earlier, so they overlap.' : 'Starts at or after the previous end, so no overlap.' }
    if (overlaps) {
      push({ phase: 'conflict', index, activeLine: 5, verdict: false, compare,
        why: `The loop stops here because meeting ${current[0]}–${current[1]} starts at ${current[0]}, before ${previous[0]}–${previous[1]} ends at ${previous[1]}. Both cannot be attended, so the answer is false.`,
        message: `Meeting ${current[0]}–${current[1]} starts before ${previous[0]}–${previous[1]} ends, so return false.` })
      push({ phase: 'done', index, activeLine: 5, verdict: false, why: 'Returning false now, so the remaining meetings are not checked.', message: 'Done: the meetings overlap, so false.' })
      return { input: meetings, result: false, frames }
    }
    push({ phase: 'compare', index, activeLine: 5, verdict: null, compare,
      why: `Meeting ${current[0]}–${current[1]} is checked against the previous end ${previous[1]}. Its start ${current[0]} is not before ${previous[1]}, so the pair is fine and the loop moves on.`,
      message: `Meeting ${current[0]}–${current[1]} starts at ${current[0]}, not before ${previous[1]}: no overlap.` })
  }
  push({ phase: 'done', index: null, activeLine: 6, verdict: true,
    why: `The loop stops here because every neighbouring pair has been checked and none overlaps. So one person can attend all ${sorted.length} meeting(s).`,
    message: 'Done: no neighbouring pair overlaps, so true.' })
  return { input: meetings, result: true, frames }
}

export const code = [
  'FUNCTION canAttendMeetings(intervals)',
  '  sort intervals by start time',
  '  FOR index FROM 1 TO length(intervals) − 1',
  '    previous ← intervals[index − 1]; current ← intervals[index]',
  '    IF current.start < previous.end THEN RETURN false',
  '  RETURN true',
]

export const python = `def can_attend_meetings(intervals):
    intervals.sort(key=lambda interval: interval[0])
    for index in range(1, len(intervals)):
        previous, current = intervals[index - 1], intervals[index]
        if current[0] < previous[1]:
            return False
    return True
`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7 }
