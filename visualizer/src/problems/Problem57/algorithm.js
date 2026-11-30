// One pass over the sorted, disjoint intervals. Intervals that end before the new one starts are kept,
// intervals that overlap it are absorbed into it, and the first interval that starts after it ends
// lets us finish early by appending the untouched suffix.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty result and the new interval.' },
  { id: 'check', label: 'Check interval', description: 'Compare the new interval with the current existing interval.' },
  { id: 'before', label: 'Before all remaining', description: 'The new interval ends before this interval starts, so it goes in before the rest.' },
  { id: 'done_early', label: 'Finish early', description: 'The new interval is placed; the untouched suffix is appended and the result returned.' },
  { id: 'after', label: 'Keep interval', description: 'This interval ends before the new one starts, so keep it unchanged.' },
  { id: 'merge', label: 'Merge overlap', description: 'They overlap: widen the new interval to cover both.' },
  { id: 'done', label: 'Complete', description: 'Append the (possibly widened) new interval and return the result.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"intervals":[[1,3]],"newInterval":[2,5]}.')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Enter an object with "intervals" and "newInterval".')
  const { intervals, newInterval } = parsed
  const isPair = pair => Array.isArray(pair) && pair.length === 2 && pair.every(Number.isInteger) && pair[0] >= 0 && pair[0] <= pair[1]
  if (!Array.isArray(intervals)) throw new Error('intervals must be an array.')
  if (!isPair(newInterval)) throw new Error('newInterval must be [start, end] with integers and start <= end.')
  if (intervals.some(pair => !isPair(pair))) throw new Error('Every interval must be [start, end] with integers and start <= end.')
  for (let k = 1; k < intervals.length; k++) {
    if (intervals[k - 1][1] >= intervals[k][0]) throw new Error('intervals must be sorted by start and must not overlap.')
  }
  return { intervals: intervals.map(pair => [...pair]), newInterval: [...newInterval] }
}

export function buildTrace({ intervals, newInterval }) {
  const frames = []
  const copy = list => list.map(pair => [...pair])
  let [newStart, newEnd] = newInterval
  const result = []
  const push = fields => frames.push({ index: -1, current: null, newStart, newEnd, result: copy(result), ...fields })

  push({ phase: 'init', activeLine: 2, why: 'The new interval is placed by comparing it with the sorted intervals in turn.', message: `Insert [${newStart}, ${newEnd}] into ${intervals.length} sorted intervals.` })

  for (let i = 0; i < intervals.length; i++) {
    const [start, end] = intervals[i]
    push({ phase: 'check', index: i, current: [start, end], activeLine: 4, why: 'Comparing ends and starts decides whether the intervals are apart or overlapping.', compare: { left: { label: 'New end', value: newEnd }, right: { label: 'Interval start', value: start }, op: newEnd < start ? '<' : '>=', verdict: newEnd < start ? 'The new interval ends first.' : 'The new interval reaches this interval.' }, message: `Compare new end ${newEnd} with start ${start}, then end ${end} with new start ${newStart}.` })
    if (newEnd < start) {
      push({ phase: 'before', index: i, current: [start, end], activeLine: 5, why: 'Once the new interval ends before the next one starts, its place is settled.', message: `[${newStart}, ${newEnd}] ends before [${start}, ${end}] starts. Place it now.` })
      result.push([newStart, newEnd])
      const tail = copy(intervals.slice(i))
      push({ phase: 'done_early', index: i, current: [start, end], activeLine: 6, why: 'The rest of the list is already sorted and disjoint, so it can be appended unchanged.', message: `Append the remaining ${tail.length} interval(s) unchanged and return.`, result: [...copy(result), ...tail] })
      return { input: { intervals, newInterval }, result: [...copy(result), ...tail], frames }
    }
    if (end < newStart) {
      result.push([start, end])
      push({ phase: 'after', index: i, current: [start, end], activeLine: 8, why: 'This interval lies completely before the new one, so it does not change.', compare: { left: { label: 'Interval end', value: end }, right: { label: 'New start', value: newStart }, op: '<', verdict: 'The interval finishes before the new one starts.' }, message: `[${start}, ${end}] ends before the new interval starts. Keep it.` })
    } else {
      const before = [newStart, newEnd]
      newStart = Math.min(newStart, start)
      newEnd = Math.max(newEnd, end)
      push({ phase: 'merge', index: i, current: [start, end], activeLine: 10, why: 'Overlapping intervals are combined into one that covers both.', message: `Overlap: [${before}] with [${start}, ${end}] becomes [${newStart}, ${newEnd}].` })
    }
  }

  result.push([newStart, newEnd])
  push({ phase: 'done', activeLine: 12, why: 'The final interval, possibly widened, is the last one in order.', message: `Append the new interval [${newStart}, ${newEnd}].` })
  push({ phase: 'done', activeLine: 13, why: 'The result is complete and sorted.', message: `Return ${result.length} interval(s).` })
  return { input: { intervals, newInterval }, result: copy(result), frames }
}

export const code = [
  'FUNCTION insert(intervals, newInterval)',
  '  newStart, newEnd ← newInterval;  result ← empty list',
  '  FOR i, [start, end] IN intervals',
  '    IF newEnd < start THEN',
  '      APPEND [newStart, newEnd] TO result',
  '      RETURN result + intervals from index i',
  '    ELSE IF end < newStart THEN',
  '      APPEND [start, end] TO result',
  '    ELSE',
  '      newStart ← min(newStart, start)',
  '      newEnd ← max(newEnd, end)',
  '  APPEND [newStart, newEnd] TO result',
  '  RETURN result',
]

export const python = `def insert(intervals, new_interval):
    new_start, new_end = new_interval
    result = []
    for i, (start, end) in enumerate(intervals):
        if new_end < start:
            result.append([new_start, new_end])
            return result + [list(pair) for pair in intervals[i:]]
        elif end < new_start:
            result.append([start, end])
        else:
            new_start = min(new_start, start)
            new_end = max(new_end, end)
    result.append([new_start, new_end])
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 14 }
