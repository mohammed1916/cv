// Backtracking over increasing values. Each path is a partial combination; the loop bound
// prunes branches that cannot reach k values, because too few candidates remain.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start the search with an empty path and candidates beginning at 1.' },
  { id: 'bound', label: 'Candidate range', description: 'Only values up to the bound can still complete a size-k group; larger values are pruned.' },
  { id: 'choose', label: 'Choose value', description: 'Append the next candidate to the path.' },
  { id: 'recurse', label: 'Recurse', description: 'Search for the remaining values, starting after the chosen value.' },
  { id: 'record', label: 'Record', description: 'The path has exactly k values, so store a copy as one answer.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the last value so the next candidate can be tried.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded group.' },
]

// Official constraints: 1 <= k <= n <= 20.
// Visual limit: the trace stores every recorded group, so C(n, k) must be at most 120.
export const MAX_VISUAL_GROUPS = 120
export const MAX_FRAMES = 20000

export function binomial(n, k) {
  let value = 1
  for (let i = 1; i <= k; i++) value = (value * (n - k + i)) / i
  return Math.round(value)
}

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"n":4,"k":2}.')
  }
  const { n, k } = data ?? {}
  if (!Number.isInteger(n) || !Number.isInteger(k)) throw new Error('n and k must be integers.')
  if (n < 1 || n > 20) throw new Error('The problem allows 1 <= n <= 20.')
  if (k < 1 || k > n) throw new Error('The problem allows 1 <= k <= n.')
  if (binomial(n, k) > MAX_VISUAL_GROUPS) {
    throw new Error(`Visual limit: this scene shows at most ${MAX_VISUAL_GROUPS} groups (C(n, k)).`)
  }
  return { n, k }
}

export function buildTrace({ n, k }) {
  const frames = []
  const result = []
  const path = []
  const push = fields => {
    if (frames.length >= MAX_FRAMES) throw new Error('Visual limit: this trace has too many steps to show.')
    frames.push({ ...fields, path: [...path], res: result.map(group => [...group]) })
  }

  push({ phase: 'init', activeLine: 10, why: 'Groups are built one value at a time, starting from an empty path.', start: 1, last: null, current: null,
    message: `Start with an empty path. Build groups of ${k} from 1 to ${n}.` })

  function backtrack(start) {
    if (path.length === k) {
      result.push([...path])
      push({ phase: 'record', activeLine: 4, compare: { left: { label: 'Path length', value: path.length }, right: { label: 'k', value: k }, op: '=', verdict: 'The lengths match, so the path is a finished group.' }, why: `The path [${path.join(', ')}] already holds ${k} values, so this exact group is kept as one answer.`, start, last: null, current: null,
        message: `Path [${path.join(', ')}] has ${k} values, so record a copy.` })
      return
    }
    const last = n - (k - path.length) + 1
    push({ phase: 'bound', activeLine: 5, compare: { left: { label: 'Values still needed', value: k - path.length }, right: { label: 'Values available', value: last - start + 1 }, op: '≤', verdict: 'Enough candidates remain, so this branch can continue.' }, why: `The path needs ${k - path.length} more values, so the last usable candidate is ${last}; anything above it is skipped.`, start, last, current: null,
      message: `Need ${k - path.length} more values from ${start} to ${last}. Larger values are pruned.` })
    for (let i = start; i <= last; i++) {
      path.push(i)
      push({ phase: 'choose', activeLine: 7, why: `Candidate ${i} is at most ${last}, so it is appended and the path becomes [${[...path].join(', ')}].`, compare: { left: { label: 'Candidate', value: i }, right: { label: 'Last allowed', value: last }, op: '≤', verdict: 'Within range, so it can be chosen.' }, start, last, current: i,
        message: `Choose ${i}. Path [${path.join(', ')}].` })
      push({ phase: 'recurse', activeLine: 8, why: `The next call starts at ${i + 1}, so ${i} cannot be picked again inside this group.`, start, last, current: i,
        message: `Recurse with candidates after ${i}.` })
      backtrack(i + 1)
      path.pop()
      push({ phase: 'unchoose', activeLine: 9, why: `Removing ${i} leaves [${path.join(', ')}], so the loop can try the next candidate in the same slot.`, start, last, current: i,
        message: `Undo ${i}. Path [${path.join(', ')}].` })
    }
  }

  backtrack(1)
  push({ phase: 'done', activeLine: 11, why: 'The search has covered every candidate, so the recorded groups are final.', start: null, last: null, current: null,
    message: `Done. ${result.length} groups found.` })
  return { input: { n, k }, result: result.map(group => [...group]), frames }
}

export const code = [
  'FUNCTION combine(n, k)',
  '  result ← empty list',
  '  FUNCTION backtrack(start, path)',
  '    IF length(path) = k THEN ADD copy of path TO result; RETURN',
  '    last ← n − (k − length(path)) + 1',
  '    FOR i FROM start TO last',
  '      APPEND i TO path',
  '      backtrack(i + 1, path)',
  '      REMOVE the last value FROM path',
  '  backtrack(1, empty path)',
  '  RETURN result',
]

export const python = `def combine(n, k):
    result = []
    path = []
    def backtrack(start):
        if len(path) == k:
            result.append(path.copy())
            return
        last = n - (k - len(path)) + 1
        for i in range(start, last + 1):
            path.append(i)
            backtrack(i + 1)
            path.pop()
    backtrack(1)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13, 11: 14 }
