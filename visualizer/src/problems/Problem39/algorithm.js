// Backtracking over sorted candidates. At each index the search either reuses the
// candidate (same index again) or moves past it. Every call is recorded as a node
// so the scene can draw the recursion tree.
export const MAX_FRAMES = 6000

export const phases = [
  { id: 'init', label: 'Start', description: 'Sort the candidates and create an empty result list.' },
  { id: 'enter', label: 'Enter call', description: 'A dfs call starts with an index, the current path and the running total.' },
  { id: 'found', label: 'Target reached', description: 'The running total equals the target, so a copy of the path is recorded.' },
  { id: 'bound', label: 'Bound check', description: 'Stop when no candidates remain or the total has overshot the target.' },
  { id: 'include', label: 'Reuse candidate', description: 'Append candidates[i] and recurse at the same index, so it can be used again.' },
  { id: 'exclude', label: 'Move on', description: 'Remove candidates[i] from the path and recurse at index i + 1.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded combination.' },
]

// Input text: an array, then the target, for example [2,3,6], 7.
// Candidates are distinct integers from 2 to 40 (at most 30 of them); the target is 1 to 40.
export function parseInput(text) {
  const match = String(text ?? '').trim().match(/^\[([^\]]*)\]\s*,?\s*(\S+)$/)
  if (!match) throw new Error('Use an array then a target, for example [2,3,6], 7.')
  const candidates = match[1].trim() === '' ? [] : match[1].split(',').map(part => Number(part.trim()))
  const target = Number(match[2])
  if (candidates.length < 1 || candidates.length > 30) throw new Error('Use between 1 and 30 candidates.')
  if (candidates.some(value => !Number.isInteger(value) || value < 2 || value > 40)) {
    throw new Error('Each candidate must be an integer from 2 to 40.')
  }
  if (new Set(candidates).size !== candidates.length) throw new Error('Candidates must be distinct.')
  if (!Number.isInteger(target) || target < 1 || target > 40) throw new Error('The target must be an integer from 1 to 40.')
  return { candidates, target }
}

export function buildTrace({ candidates, target }) {
  const sorted = [...candidates].sort((a, b) => a - b)
  const frames = []
  const result = []
  const path = []
  const nodes = []
  let activeNode = null
  let nextId = 0

  // Snapshot: every array is copied, and recorded combinations or nodes are never mutated later.
  const push = fields => {
    if (frames.length >= MAX_FRAMES) {
      throw new Error(`Visual trace limit: more than ${MAX_FRAMES} steps. Try fewer or smaller candidates.`)
    }
    frames.push({
      i: null, total: 0, ...fields,
      sorted: [...sorted], path: [...path], res: [...result], nodes: [...nodes], activeNode,
      target,
    })
  }

  function dfs(i, total, parent, depth) {
    const id = nextId++
    nodes.push({ id, parent, depth, i, total, path: [...path] })
    activeNode = id
    push({ phase: 'enter', i, total, activeLine: 4, why: `This call starts at index ${i}, so only candidates from position ${i} onward may still be added, and the path already sums to ${total}.`,  message: `Call dfs(i=${i}, total=${total}) with path [${path.join(', ')}].` })
    push({ phase: 'enter', i, total, activeLine: 5, why: `The path sums to ${total}, and that is compared with the target ${target} before anything else.`, compare: { left: { label: 'Running total', value: total }, right: { label: 'Target', value: target }, op: total === target ? '=' : '≠', verdict: total === target ? 'Equal, so this combination is recorded.' : 'Not equal, so the search continues.' },  message: `Is total ${total} equal to the target ${target}?` })

    if (total === target) {
      result.push([...path])
      push({ phase: 'found', i, total, activeLine: 6, compare: { left: { label: 'Running total', value: total }, right: { label: 'Target', value: target }, op: '=', verdict: 'Equal, so the path is recorded.' }, why: `The path sums to exactly ${total}, the target ${target}, so [${path.join(', ')}] is a valid combination to copy out.`,  message: `Target reached. Record [${path.join(', ')}].` })
      push({ phase: 'found', i, total, activeLine: 7, why: `Adding any candidate to [${path.join(', ')}] would push the total past ${target}, so this branch ends here.`,  message: 'Return: this branch is complete.' })
      return
    }

    const outOfRange = i >= sorted.length || total > target
    push({
      phase: 'bound', i, total, activeLine: 8, why: `The total ${total} is checked against ${target}, and the index ${i} against ${sorted.length} candidates, to decide whether this branch can still reach the target.`, compare: { left: { label: 'Running total', value: total }, right: { label: 'Target', value: target }, op: total > target ? '>' : '<=', verdict: outOfRange ? 'Too far, so this branch stops.' : 'Still within bounds, so this candidate can be tried.' }, 
      message: outOfRange
        ? `Stop: i=${i} is past the candidates or total ${total} exceeds ${target}.`
        : `Within bounds: candidates[${i}] = ${sorted[i]} can be tried.`,
    })
    if (outOfRange) return

    path.push(sorted[i])
    push({ phase: 'include', i, total, activeLine: 9, why: `candidates[${i}] = ${sorted[i]} fits, so it is appended to the path before any deeper search.`,  message: `Append ${sorted[i]}: path is now [${path.join(', ')}].` })
    push({ phase: 'include', i, total, activeLine: 10, why: `Recursing at the same index ${i} keeps ${sorted[i]} available, so the total ${total + sorted[i]} can use it again.`,  message: `Recurse at the same index ${i}; the total becomes ${total + sorted[i]}.` })
    dfs(i, total + sorted[i], id, depth + 1)

    activeNode = id
    const removed = path.pop()
    push({ phase: 'exclude', i, total, activeLine: 11, why: `Once the deeper search returns, ${removed} is taken back off so the path is correct for the next candidate.`,  message: `Remove ${removed}: path is back to [${path.join(', ')}].` })
    push({ phase: 'exclude', i, total, activeLine: 12, why: `Recursing at index ${i + 1} means candidates[${i}] = ${sorted[i]} is not used again on this branch, so the total stays ${total}.`,  message: `Recurse at index ${i + 1}, leaving candidates[${i}] out.` })
    dfs(i + 1, total, id, depth + 1)
  }

  push({ phase: 'init', activeLine: 2, why: 'Sorting first makes the search try candidates in a fixed order.',  message: `Sort the candidates: [${sorted.join(', ')}].` })
  push({ phase: 'init', activeLine: 3, why: 'The result list collects every combination that hits the target.',  message: 'Start with an empty result list.' })
  push({ phase: 'enter', i: 0, total: 0, activeLine: 13, why: 'The search starts at the first candidate with an empty path and zero total.',  message: 'Initial call dfs(0, empty path, 0).' })
  dfs(0, 0, null, 0)
  activeNode = null
  push({ phase: 'done', activeLine: 14, why: 'All branches are explored, so the recorded list is final.',  message: `Search complete: ${result.length} combination${result.length === 1 ? '' : 's'}.` })
  return { input: { candidates: [...candidates], target }, result: result.map(combo => [...combo]), frames }
}

export const code = [
  'FUNCTION combinationSum(candidates, target)',
  '  sort candidates ascending',
  '  result ← empty list',
  '  FUNCTION dfs(i, path, total)',
  '    IF total = target THEN',
  '      ADD a copy of path TO result',
  '      RETURN',
  '    IF i ≥ length(candidates) OR total > target THEN RETURN',
  '    APPEND candidates[i] TO path',
  '    dfs(i, path, total + candidates[i])',
  '    REMOVE the last item FROM path',
  '    dfs(i + 1, path, total)',
  '  dfs(0, empty path, 0)',
  '  RETURN result',
]

export const python = `def combination_sum(candidates, target):
    candidates = sorted(candidates)
    result = []
    path = []
    def dfs(i, total):
        if total == target:
            result.append(path.copy())
            return
        if i >= len(candidates) or total > target:
            return
        path.append(candidates[i])
        dfs(i, total + candidates[i])
        path.pop()
        dfs(i + 1, total)
    dfs(0, 0)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15, 14: 16 }
