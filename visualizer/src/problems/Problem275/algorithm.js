// Binary search for the leftmost sorted index whose paper count (n - index) is supported.
export const phases = [
  { id: 'init', label: 'Start', description: 'Search the whole sorted citation array: low = 0, high = n - 1.' },
  { id: 'probe', label: 'Probe middle', description: 'Take the middle index and compare citations[mid] with the n - mid papers that need that many citations.' },
  { id: 'supported', label: 'Supported', description: 'citations[mid] reaches n - mid, so this index qualifies. Search left for an earlier qualifying index.' },
  { id: 'short', label: 'Too few', description: 'citations[mid] is below n - mid, so indexes up to mid fail. Search right.' },
  { id: 'done', label: 'Complete', description: 'Return n - low: the first qualifying index gives the h-index.' },
]

// Official constraints, checked against local-reference/leetcode/raw/h-index-ii.json:
// 1 <= n <= 10^5, 0 <= citations[i] <= 1000, citations sorted in ascending order.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  const body = raw.replace(/^\[/, '').replace(/\]$/, '').trim()
  const parts = body === '' ? [] : body.split(',').map(part => part.trim())
  if (parts.length < 1) throw new Error('Enter at least one citation count.')
  if (parts.length > 100000) throw new Error('The problem allows at most 100000 citations.')
  const citations = parts.map(part => {
    if (!/^\d+$/.test(part)) throw new Error(`"${part}" is not a whole number of citations.`)
    return Number(part)
  })
  citations.forEach(value => {
    if (value > 1000) throw new Error('Each citation count is at most 1000.')
  })
  citations.forEach((value, index) => {
    if (index > 0 && value < citations[index - 1]) throw new Error('Citations must be sorted in ascending order.')
  })
  return citations
}

export function buildTrace(citations) {
  const n = citations.length
  const frames = []
  const push = fields => frames.push({ n, ...fields })
  let low = 0
  let high = n - 1
  push({ phase: 'init', activeLine: 3, low, high, mid: null, papers: null, value: null, output: null,
    why: `We do this step and repeat it until the search window is empty, meaning low passes high. The window starts as the whole array, from 0 to ${high}.`,
    compare: null,
    message: `Search ${n} sorted citation counts with low = 0 and high = ${high}.` })
  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const papers = n - mid
    const value = citations[mid]
    push({ phase: 'probe', activeLine: 7, low, high, mid, papers, value, output: null,
      why: `The middle of [${low}, ${high}] is index ${mid}. Index ${mid} leaves ${papers} papers at or after it, so it needs at least ${papers} citations to qualify.`,
      compare: { left: { label: `citations[${mid}]`, value }, right: { label: 'Papers needed', value: papers }, op: value >= papers ? '>=' : '<', verdict: value >= papers ? 'Enough, so this index qualifies.' : 'Too few, so this index fails.' },
      message: `mid = ${mid}: citations[${mid}] = ${value}, and n - ${mid} = ${papers} papers need that many.` })
    if (value >= papers) {
      high = mid - 1
      push({ phase: 'supported', activeLine: 8, low, high, mid, papers, value, output: null,
        why: `Index ${mid} qualifies, so a smaller index might too. The answer is at or before ${mid}, so high moves to ${high}.`,
        compare: null,
        message: `${value} ≥ ${papers}: index ${mid} qualifies, so search left with high = ${high}.` })
    } else {
      low = mid + 1
      push({ phase: 'short', activeLine: 9, low, high, mid, papers, value, output: null,
        why: `Index ${mid} fails. The array is sorted, so every index up to ${mid} has no more citations and needs no fewer papers, so they all fail. low moves to ${low}.`,
        compare: null,
        message: `${value} < ${papers}: index ${mid} fails, so search right with low = ${low}.` })
    }
  }
  const output = n - low
  push({ phase: 'done', activeLine: 10, low, high, mid: null, papers: null, value: null, output,
    why: `The loop stops here because low = ${low} is greater than high = ${high}, so no window is left. The first qualifying index is ${low}, so the h-index is ${n} - ${low} = ${output}.`,
    compare: null,
    message: `low = ${low}, so the h-index is ${n} - ${low} = ${output}.` })
  return { input: citations, result: output, frames }
}

export const code = [
  'FUNCTION hIndex(citations)',
  '  n ← length(citations)',
  '  low ← 0, high ← n − 1',
  '  WHILE low ≤ high',
  '    mid ← ⌊(low + high) / 2⌋',
  '    papers ← n − mid',
  '    IF citations[mid] ≥ papers THEN',
  '      high ← mid − 1',
  '    ELSE low ← mid + 1',
  '  RETURN n − low',
]

export const python = `def h_index(citations):
    n = len(citations)
    low, high = 0, n - 1
    while low <= high:
        mid = (low + high) // 2
        papers = n - mid
        if citations[mid] >= papers:
            high = mid - 1
        else:
            low = mid + 1
    return n - low`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 11 }
