// Sort by start, then extend the last merged interval while the next one touches or overlaps it.
// Closed intervals: [1,4] and [4,5] share the point 4, so they merge.

export const phases = [
  { id: 'init', label: 'Input', description: 'Start with the intervals in their given order.' },
  { id: 'sorted', label: 'Sort by start', description: 'Order the intervals by start so overlaps are neighbours. Start an empty merged list.' },
  { id: 'eval', label: 'Take next interval', description: 'Read the next interval in sorted order.' },
  { id: 'check', label: 'Compare', description: 'Does the last merged interval end before this one starts?' },
  { id: 'append', label: 'Append', description: 'No overlap: this interval starts a new merged block.' },
  { id: 'merge', label: 'Merge', description: 'Overlap or touching: extend the last merged end to the larger of the two ends.' },
  { id: 'done', label: 'Complete', description: 'Return the merged list.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let intervals
  try {
    intervals = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON array of [start, end] pairs, for example [[1,3],[2,6]].')
  }
  if (!Array.isArray(intervals) || intervals.length === 0) throw new Error('Provide a non-empty array of [start, end] pairs.')
  for (const pair of intervals) {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger)) {
      throw new Error('Every interval must be a pair of integers [start, end].')
    }
    if (pair[0] < 0) throw new Error('Interval starts must be non-negative.')
    if (pair[0] > pair[1]) throw new Error('Start time cannot be greater than end time.')
  }
  return intervals.map(pair => [pair[0], pair[1]])
}

export function buildTrace(intervals) {
  const frames = []
  const copy = list => list.map(pair => [...pair])
  const ordered = copy(intervals)
  const merged = []
  const push = fields => frames.push({ ordered: copy(ordered), index: -1, current: null, merged: copy(merged), lastEnd: null, compare: null, why: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'Sorting by start puts intervals that can overlap next to each other.', message: 'Sort intervals by start so that anything that overlaps is next to each other.' })

  ordered.sort((a, b) => a[0] - b[0])
  push({ phase: 'sorted', activeLine: 3, why: 'With the intervals ordered by start, each one only needs checking against the last merged block.', message: 'Intervals sorted by start. The merged list is empty.' })

  ordered.forEach((pair, index) => {
    const [start, end] = pair
    push({ phase: 'eval', index, current: [start, end], activeLine: 4, why: `Interval ${index + 1} of ${intervals.length} in sorted order is the next one to place or merge.`, message: `Take interval [${start}, ${end}].` })
    const last = merged[merged.length - 1]
    const lastEnd = last ? last[1] : null
    push({
      phase: 'check', index, current: [start, end], lastEnd, activeLine: 5,
      why: last ? `The last merged block ends at ${lastEnd}, so comparing it with start ${start} shows whether they touch or overlap.` : 'No block exists yet, so this interval starts the merged list.',
      compare: last ? { left: { label: 'Last end', value: lastEnd }, right: { label: 'Start', value: start }, op: last[1] < start ? '<' : '>=', verdict: last[1] < start ? 'No overlap, so start a new block.' : 'Touching or overlapping, so merge.' } : null,
      message: last ? `Is last end (${lastEnd}) < start (${start})?` : 'The merged list is empty, so there is nothing to overlap.',
    })
    if (!last || last[1] < start) {
      merged.push([start, end])
      push({ phase: 'append', index, current: [start, end], activeLine: 6, why: `Start ${start} is past the last block end, so [${start}, ${end}] cannot join it and becomes a new block.`, message: `No overlap. Append [${start}, ${end}].` })
    } else {
      const newEnd = Math.max(last[1], end)
      last[1] = newEnd
      push({ phase: 'merge', index, current: [start, end], lastEnd, activeLine: 8, why: `Start ${start} does not pass the last end ${lastEnd}, so the blocks touch or overlap and the end must grow to ${Math.max(lastEnd, end)}.`, compare: { left: { label: 'Last end', value: lastEnd }, right: { label: 'This end', value: end }, op: lastEnd >= end ? '>=' : '<', verdict: 'Keep the larger end.' }, message: `Overlap or touch. Last end becomes max(${lastEnd}, ${end}) = ${newEnd}.` })
    }
  })

  push({ phase: 'done', activeLine: 9, merged: copy(merged), why: `All ${intervals.length} intervals were placed or merged, so the ${merged.length} block(s) are final.`, message: `All ${intervals.length} intervals processed. Return ${merged.length} merged block(s).` })
  return { input: intervals, result: copy(merged), frames }
}

export const code = [
  'FUNCTION merge(intervals)',
  '  sort intervals by start',
  '  merged ← empty list',
  '  FOR EACH [start, end] IN intervals',
  '    IF merged is empty OR last(merged).end < start THEN',
  '      APPEND [start, end] TO merged',
  '    ELSE',
  '      last(merged).end ← max(last(merged).end, end)',
  '  RETURN merged',
]

export const python = `def merge(intervals):
    ordered = sorted(intervals, key=lambda pair: pair[0])
    merged = []
    for start, end in ordered:
        if not merged or merged[-1][1] < start:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
