// Sort the starts once, then binary-search the first start at or after each end.
export const phases = [
  { id: 'init', label: 'Start', description: 'Read the intervals and prepare an empty answer of -1 for each one.' },
  { id: 'sort_starts', label: 'Sort starts', description: 'Order interval indices by start value so binary search can run on the starts.' },
  { id: 'query', label: 'Query end', description: 'Take the next interval and search for the smallest start that is at least its end.' },
  { id: 'search', label: 'Binary search', description: 'Check the middle start inside the live window [low, high].' },
  { id: 'decide', label: 'Compare', description: 'A start at or after the end is a candidate, so search further left; otherwise search right.' },
  { id: 'record', label: 'Record', description: 'Store the original index of the best candidate, or keep -1 when none exists.' },
  { id: 'complete', label: 'Complete', description: 'Return the right-interval index for every interval.' },
]

// Official constraints (checked against the local statement): 1 <= n <= 2 * 10^4,
// -10^6 <= start <= end <= 10^6, every start is unique.
export function parseInput(text) {
  let intervals
  try {
    intervals = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter intervals as a JSON array of [start, end] pairs.')
  }
  if (!Array.isArray(intervals)) throw new Error('Intervals must be a JSON array.')
  if (intervals.length < 1 || intervals.length > 20000) throw new Error('The problem allows 1 to 20000 intervals.')
  const starts = new Set()
  for (const pair of intervals) {
    if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isInteger)) {
      throw new Error('Each interval must be a pair of integers [start, end].')
    }
    const [start, end] = pair
    if (start < -1000000 || end > 1000000 || start > end) throw new Error('Each interval needs -10^6 <= start <= end <= 10^6.')
    if (starts.has(start)) throw new Error('Every interval start must be unique.')
    starts.add(start)
  }
  return intervals
}

export function buildTrace(intervals) {
  const n = intervals.length
  const frames = []
  const result = new Array(n).fill(-1)
  let order = []
  let starts = []
  const push = fields => frames.push({
    ...fields,
    i: fields.i ?? null,
    end: fields.end ?? null,
    low: fields.low ?? null,
    high: fields.high ?? null,
    mid: fields.mid ?? null,
    best: fields.best ?? null,
    order: [...order],
    starts: [...starts],
    result: [...result],
  })

  push({ phase: 'init', activeLine: 1, message: `Find the right interval for each of ${n} intervals.` })

  order = intervals.map((_, index) => index).sort((a, b) => intervals[a][0] - intervals[b][0])
  push({ phase: 'sort_starts', activeLine: 3, message: 'Sort interval indices by start value.' })
  starts = order.map(index => intervals[index][0])
  push({ phase: 'sort_starts', activeLine: 4, message: `Sorted starts: [${starts.join(', ')}].` })

  for (let i = 0; i < n; i++) {
    const end = intervals[i][1]
    let low = 0
    let high = n - 1
    let best = -1
    push({ phase: 'query', activeLine: 6, i, end, message: `Interval ${i} ends at ${end}; search starts >= ${end}.` })
    push({ phase: 'query', activeLine: 7, i, end, low, high, best, message: `Window [0, ${high}], no candidate yet.` })

    while (low <= high) {
      const mid = Math.floor((low + high) / 2)
      push({ phase: 'search', activeLine: 9, i, end, low, high, mid, best,
        message: `Check mid ${mid}: start ${starts[mid]} against end ${end}.` })
      if (starts[mid] >= end) {
        best = mid
        high = mid - 1
        push({ phase: 'decide', activeLine: 10, i, end, low, high, mid, best,
          message: `${starts[mid]} >= ${end}: candidate at sorted position ${mid}; search left.` })
      } else {
        low = mid + 1
        push({ phase: 'decide', activeLine: 11, i, end, low, high, mid, best,
          message: `${starts[mid]} < ${end}: search right.` })
      }
    }

    if (best !== -1) result[i] = order[best]
    push({ phase: 'record', activeLine: 12, i, end, low, high, best,
      message: best === -1 ? `No start is at least ${end}: interval ${i} gets -1.` : `Interval ${i} gets original index ${order[best]}.` })
  }

  push({ phase: 'complete', activeLine: 13, message: `Done: [${result.join(', ')}].` })
  return { input: intervals, result: [...result], frames }
}

export const code = [
  'FUNCTION findRightInterval(intervals)',
  '  n ← length of intervals',
  '  order ← indices sorted by start value',
  '  starts ← start values listed in order',
  '  result ← n copies of -1',
  '  FOR i ← 0 TO n-1 (end ← intervals[i].end)',
  '    low ← 0, high ← n-1, best ← -1',
  '    WHILE low ≤ high',
  '      mid ← floor((low + high) / 2)',
  '      IF starts[mid] ≥ end THEN best ← mid, high ← mid-1',
  '      ELSE low ← mid + 1',
  '    IF best ≠ -1 THEN result[i] ← order[best]',
  '  RETURN result',
]

export const python = `def find_right_interval(intervals):
    n = len(intervals)
    order = sorted(range(n), key=lambda i: intervals[i][0])
    starts = [intervals[i][0] for i in order]
    result = [-1] * n
    for i, (_, end) in enumerate(intervals):
        low, high, best = 0, n - 1, -1
        while low <= high:
            mid = (low + high) // 2
            if starts[mid] >= end:
                best = mid
                high = mid - 1
            else:
                low = mid + 1
        if best != -1:
            result[i] = order[best]
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 13, 12: 15, 13: 17 }
