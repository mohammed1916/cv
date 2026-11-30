// H-index: sort the citation counts from high to low. The h-index is the last rank i+1 whose count is at least i+1.
// Once a count falls below its rank, no later (smaller) count can meet its rank, so the scan stops.

export const phases = [
  { id: 'init', label: 'Sort', description: 'Sort the citation counts from highest to lowest.' },
  { id: 'check', label: 'Compare', description: 'Compare the paper at this rank with the rank number itself.' },
  { id: 'raise', label: 'Raise h', description: 'This paper meets its rank, so h becomes the rank.' },
  { id: 'stop', label: 'Stop', description: 'The count is below its rank, so no later paper can qualify. Stop scanning.' },
  { id: 'done', label: 'Complete', description: 'Return h.' },
]

// Official bounds (checked against the cached statement): 1 to 5000 papers, each count from 0 to 1000.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of citation counts, for example [3, 0, 6].')
  }
  if (!Array.isArray(parsed)) throw new Error('Enter a JSON array of citation counts.')
  if (parsed.length < 1 || parsed.length > 5000) throw new Error('Use between 1 and 5000 papers.')
  parsed.forEach((count, index) => {
    if (!Number.isInteger(count) || count < 0 || count > 1000) throw new Error(`Citation ${index} must be a whole number from 0 to 1000.`)
  })
  return parsed
}

export function buildTrace(citations) {
  const sorted = [...citations].sort((a, b) => b - a)
  const frames = []
  let h = 0
  const push = fields => frames.push({ h, ...fields })

  push({ phase: 'init', index: null, activeLine: 2, compare: null,
    why: `We do this step and repeat it until the rank passes the count, or the papers run out. Sorting from highest to lowest gives [${sorted.join(', ')}].`,
    message: `Sort descending: [${sorted.join(', ')}].` })
  push({ phase: 'init', index: null, activeLine: 3, compare: null,
    why: 'h starts at 0, the safe answer when no rank has been confirmed yet.',
    message: 'Start with h = 0.' })
  for (let i = 0; i < sorted.length; i++) {
    const rank = i + 1
    const count = sorted[i]
    push({
      phase: 'check', index: i, activeLine: 5,
      why: `Rank ${rank} is the ${rank}${rank === 1 ? 'st' : rank === 2 ? 'nd' : rank === 3 ? 'rd' : 'th'} paper in the sorted list, with ${count} citation${count === 1 ? '' : 's'}. The test asks whether the paper has at least as many citations as its rank.`,
      compare: { left: { label: 'Citations', value: count }, right: { label: 'Rank', value: rank }, op: count < rank ? '<' : '>=', verdict: count < rank ? 'Below the rank, so the scan stops.' : 'Meets the rank, so h can rise.' },
      message: `Rank ${rank}: ${count} citation(s) against a rank of ${rank}.`,
    })
    if (count < rank) {
      push({ phase: 'stop', index: i, activeLine: 5, compare: null,
        why: `The loop stops here because ${count} citation${count === 1 ? '' : 's'} is below rank ${rank}. Later papers have no more citations, and their ranks only grow, so none of them can qualify.`,
        message: `${count} is below ${rank}, so no later paper can qualify. Stop.` })
      break
    }
    h = rank
    push({ phase: 'raise', index: i, activeLine: 6, compare: null,
      why: `The paper at rank ${rank} has ${count} citations, which is enough. So ${rank} papers each have at least ${rank} citations, and h becomes ${h}.`,
      message: `${count} >= ${rank}, so h becomes ${h}.` })
  }
  push({ phase: 'done', index: null, activeLine: 7, compare: null,
    why: `The loop stops here because every rank has been checked or the scan was cut short. The largest rank that passed is ${h}, so that is the h-index.`,
    message: `H-index is ${h}.` })
  return { input: citations, result: h, sorted, frames }
}

export const code = [
  'FUNCTION hIndex(citations)',
  '  sort citations in descending order',
  '  h ← 0',
  '  FOR i ← 0 TO length(citations) − 1',
  '    IF citations[i] < i + 1 THEN BREAK',
  '    h ← i + 1',
  '  RETURN h',
]

export const python = `def h_index(citations):
    citations = sorted(citations, reverse=True)
    h = 0
    for i, count in enumerate(citations):
        if count < i + 1:
            break
        h = i + 1
    return h`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8 }
