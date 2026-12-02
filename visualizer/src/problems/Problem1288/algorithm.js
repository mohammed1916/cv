export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with no kept intervals and no furthest end yet.' },
  { id: 'sort', label: 'Sort', description: 'Order intervals by start ascending; for equal starts, longer intervals come first.' },
  { id: 'compare', label: 'Compare end', description: 'An interval is covered when its end does not pass the furthest end seen so far.' },
  { id: 'covered', label: 'Covered', description: 'This interval lies inside an earlier interval, so it is not counted.' },
  { id: 'keep', label: 'Keep', description: 'This interval extends past every earlier end, so it survives; update the furthest end.' },
  { id: 'done', label: 'Complete', description: 'Return how many intervals were kept.' },
]

export function parseInput(text) {
  const intervals = JSON.parse(text)
  if (!Array.isArray(intervals) || intervals.length < 1 || intervals.length > 30) throw new Error('Use a JSON array of 1 to 30 pairs, such as [[1, 4], [2, 3]].')
  if (!intervals.every(p => Array.isArray(p) && p.length === 2 && p.every(Number.isInteger) && p[0] >= 0 && p[0] <= p[1] && p[1] <= 100)) throw new Error('Each pair is [start, end] with integers 0 <= start <= end <= 100.')
  const keys = new Set(intervals.map(([a, b]) => `${a},${b}`))
  if (keys.size !== intervals.length) throw new Error('Intervals must be distinct so that each one is identifiable.')
  return intervals
}

export function buildTrace(intervals) {
  const items = intervals.map(([start, end], index) => ({ start, end, index })).sort((x, y) => x.start - y.start || y.end - x.end)
  const kept = []
  let maxEnd = null
  const snap = (current, covered) => ({
    order: items.map(it => ({ start: it.start, end: it.end, index: it.index })),
    current, maxEnd, kept: [...kept], covered,
  })
  const frames = [{ phase: 'start', why: 'Nothing has been kept and no furthest end exists yet, so the sweep begins with an empty state.', compare: null, activeLine: L('set count to 0'), pythonLine: P('count = 0'), snapshot: snap(null, null), message: `${intervals.length} distinct intervals. Sorting first lets each one be checked against earlier ones only.` }]
  frames.push({ phase: 'sort', why: 'Sorting by start lets every interval meet the intervals that could cover it first. Equal starts put the longer interval first, so it can cover the shorter one.', compare: null, activeLine: L('sort intervals by'), pythonLine: P('intervals.sort'), snapshot: snap(null, null), message: 'Sorted by start ascending, and longer intervals first when starts tie.' })
  for (const it of items) {
    frames.push({ phase: 'compare', why: maxEnd === null ? `Nothing has been kept yet, so no earlier interval can cover [${it.start}, ${it.end}].` : `It starts no earlier than any kept interval, so only its end can be covered. Its end ${it.end} is checked against the furthest kept end ${maxEnd}.`, compare: maxEnd === null ? null : { left: { label: 'Interval end', value: it.end }, right: { label: 'Furthest kept end', value: maxEnd }, op: '<=', verdict: it.end <= maxEnd ? 'The end does not pass it, so the interval is covered.' : 'The end passes it, so the interval is kept.' }, activeLine: L('if max_end exists'), pythonLine: P('end <= max_end'), snapshot: snap(it.index, null), message: `Interval [${it.start}, ${it.end}] is compared with the furthest end ${maxEnd === null ? 'none yet' : maxEnd}.` })
    if (maxEnd !== null && it.end <= maxEnd) {
      frames.push({ phase: 'covered', why: `Its end ${it.end} does not pass ${maxEnd}, and its start is no earlier than that kept interval's start, so the kept interval already contains it.`, compare: null, activeLine: L('skip it'), pythonLine: P('continue'), snapshot: snap(it.index, true), message: `[${it.start}, ${it.end}] ends by ${maxEnd}, so an earlier interval covers it.` })
    } else {
      kept.push(it.index)
      maxEnd = it.end
      frames.push({ phase: 'keep', why: maxEnd === null ? 'Nothing is kept yet, so nothing can cover this interval.' : `Its end ${it.end} passes every earlier end, so no kept interval contains it. It is counted and becomes the new furthest end.`, compare: null, activeLine: L('count = count + 1'), pythonLine: P('count += 1'), snapshot: snap(it.index, false), message: `[${it.start}, ${it.end}] reaches past the earlier ends, so it is kept. Furthest end is now ${maxEnd}.` })
    }
  }
  const result = kept.length
  frames.push({ phase: 'done', why: 'Every interval has been either kept or covered, so the kept count is the answer.', compare: null, activeLine: L('return count'), pythonLine: P('return count'), snapshot: snap(null, null), message: `${result} intervals are not covered by another interval.` })
  return { input: intervals, result, frames }
}

export const code = `count intervals that are not covered:
  set count to 0
  set max_end to nothing
  sort intervals by start ascending, then end descending
  for each interval [s, e] in that order:
    if max_end exists and e <= max_end:
      skip it, since an earlier interval covers it
    else:
      count = count + 1
      set max_end to e
  return count`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def count_uncovered(intervals):
    count = 0
    max_end = None
    intervals.sort(key=lambda p: (p[0], -p[1]))
    for start, end in intervals:
        if max_end is not None and end <= max_end:
            continue
        count += 1
        max_end = end
    return count
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
