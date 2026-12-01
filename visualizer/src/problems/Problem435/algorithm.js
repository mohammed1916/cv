// Greedy by end time: sort the intervals by end, keep each interval that starts at or after
// the end of the last kept interval, and count the rest as removals.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with no kept interval: the kept end is minus infinity, so the first interval is always kept.' },
  { id: 'sort', label: 'Sort by end', description: 'Order the intervals by end time; ties keep their input order.' },
  { id: 'check', label: 'Check overlap', description: 'Compare the current interval start with the end of the last kept interval.' },
  { id: 'keep', label: 'Keep', description: 'The interval starts at or after the kept end, so it touches nothing kept; keep it and move the kept end.' },
  { id: 'remove', label: 'Remove', description: 'The interval starts before the kept end, so it overlaps; remove it and count it.' },
  { id: 'done', label: 'Complete', description: 'Every interval was considered; the removal count is the answer.' },
]

// Official constraints (local statement cache, verified): 1 to 10^5 intervals, each [start, end]
// with -5*10^4 <= start < end <= 5*10^4. Visual limit only: the scene shows at most 40 intervals.
export const MAX_VISUAL_INTERVALS = 40
const LIMIT = 50000

export function parseInput(text) {
  let intervals
  try {
    intervals = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Give the intervals as a JSON array of [start, end] pairs, for example [[1,3],[2,4]].')
  }
  if (!Array.isArray(intervals) || intervals.length === 0) throw new Error('Give at least one [start, end] pair.')
  if (intervals.length > MAX_VISUAL_INTERVALS) {
    throw new Error(`This visualizer shows at most ${MAX_VISUAL_INTERVALS} intervals (a visual limit; the official limit is 10^5).`)
  }
  intervals.forEach((pair, index) => {
    const where = `Interval ${index + 1}`
    if (!Array.isArray(pair) || pair.length !== 2) throw new Error(`${where} must be a [start, end] pair.`)
    const [start, end] = pair
    if (!Number.isInteger(start) || !Number.isInteger(end)) throw new Error(`${where} must use whole numbers.`)
    if (start < -LIMIT || end > LIMIT) throw new Error(`${where} must lie within -50000 to 50000.`)
    if (start >= end) throw new Error(`${where} needs start < end.`)
  })
  return intervals.map(([start, end], index) => ({ start, end, index }))
}

export function buildTrace(items) {
  // Stable sort by end, then original index, so the order is deterministic.
  const sorted = [...items].sort((a, b) => a.end - b.end || a.index - b.index)
  const frames = []
  const kept = []
  const removed = []
  let keptEnd = null // null stands for minus infinity before the first keep
  const snap = (phase, activeLine, message, current = null, why = '', compare = null) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    current,
    order: sorted.map(item => ({ ...item })),
    kept: kept.map(item => ({ ...item })),
    removed: removed.map(item => ({ ...item })),
    keptEnd,
    removedCount: removed.length,
  })

  snap('start', 1, `Start with ${items.length} intervals and no kept interval.`, null,
    'We sort by end and repeat: keep an interval if it starts at or after the last kept end, otherwise remove it. This stops after the last interval.')
  snap('sort', 2, `Sorted by end: ${sorted.map(item => `[${item.start}, ${item.end}]`).join(', ')}.`, null,
    'Ending earliest leaves the most room for later intervals, so the greedy choice is to look at intervals in end order.')
  snap('start', 3, 'keptEnd = minus infinity, removed = 0.', null,
    'Nothing is kept yet, so the kept end is minus infinity and the first interval can never clash.')
  for (const item of sorted) {
    const first = keptEnd === null
    snap('check', 4, `Consider [${item.start}, ${item.end}]: is ${item.start} ≥ ${keptEnd ?? '−∞'}?`, item.index,
      `Compare this interval's start with the end of the last kept interval. Only a start before that end means an overlap.`,
      { left: { label: 'Start', value: item.start }, right: { label: 'Kept end', value: keptEnd ?? '−∞' }, op: '>=', verdict: first ? 'Nothing is kept yet, so it is kept.' : (item.start >= keptEnd ? 'It starts at or after the kept end, so it is kept.' : 'It starts too early, so it overlaps.') })
    if (keptEnd === null || item.start >= keptEnd) {
      kept.push(item)
      keptEnd = item.end
      snap('keep', 6, `${item.start} ≥ the kept end, so keep [${item.start}, ${item.end}]; keptEnd becomes ${keptEnd}.`, item.index,
        `[${item.start}, ${item.end}] touches nothing kept, so it stays. Its end ${keptEnd} is now the boundary for later intervals.`)
    } else {
      removed.push(item)
      snap('remove', 8, `${item.start} < ${keptEnd}, so [${item.start}, ${item.end}] overlaps; remove it.`, item.index,
        `[${item.start}, ${item.end}] begins before the kept interval ends, so one of the two must go. The one ending later is the one removed, and the count goes up by one.`)
    }
  }
  snap('done', 9, `Done: remove ${removed.length} interval${removed.length === 1 ? '' : 's'}.`, null,
    `The loop stops here because every interval has been considered. The removal count ${removed.length} is the answer.`)
  return { input: items, result: removed.length, frames }
}

export const code = [
  'FUNCTION eraseOverlapIntervals(intervals)',
  '  sort intervals by end time, ascending',
  '  keptEnd ← −∞; removed ← 0',
  '  FOR EACH [start, end] IN intervals:',
  '    IF start ≥ keptEnd THEN',
  '      keep it: keptEnd ← end',
  '    ELSE',
  '      remove it: removed ← removed + 1',
  '  RETURN removed',
]

export const python = `def erase_overlap_intervals(intervals):
    intervals.sort(key=lambda pair: pair[1])
    kept_end = float('-inf')
    removed = 0
    for start, end in intervals:
        if start >= kept_end:
            kept_end = end
        else:
            removed += 1
    return removed`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = {
  1: 1,
  2: 2,
  3: 3,
  4: 5,
  6: 7,
  8: 9,
  9: 10,
}
