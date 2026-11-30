// Backtracking over sorted candidates where each index is used at most once.
// After the include branch returns, every equal value that follows is skipped so
// the same combination is not produced twice from equal values at one depth.
export const MAX_FRAMES = 6000

export const phases = [
  { id: 'init', label: 'Start', description: 'Sort the candidates so equal values sit next to each other, and create an empty result list.' },
  { id: 'enter', label: 'Enter call', description: 'A dfs call starts with an index, the current path and the running total.' },
  { id: 'found', label: 'Target reached', description: 'The running total equals the target, so a copy of the path is recorded.' },
  { id: 'bound', label: 'Bound check', description: 'Stop when no candidates remain or the total has overshot the target.' },
  { id: 'include', label: 'Use candidate', description: 'Append candidates[i] and recurse at index i + 1, so each index is used once.' },
  { id: 'exclude', label: 'Drop candidate', description: 'Remove candidates[i] from the path before the skip branch.' },
  { id: 'skip', label: 'Skip duplicates', description: 'Advance past equal values so the skip branch does not repeat a combination.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded combination.' },
]

// Input text: an array, then the target, for example [2,2,3], 5.
// Official limits: 1 to 100 candidates, each 1 to 50; the target is 1 to 30.
export function parseInput(text) {
  const match = String(text ?? '').trim().match(/^\[([^\]]*)\]\s*,?\s*(\S+)$/)
  if (!match) throw new Error('Use an array then a target, for example [2,2,3], 5.')
  const candidates = match[1].trim() === '' ? [] : match[1].split(',').map(part => Number(part.trim()))
  const target = Number(match[2])
  if (candidates.length < 1 || candidates.length > 100) throw new Error('Use between 1 and 100 candidates.')
  if (candidates.some(value => !Number.isInteger(value) || value < 1 || value > 50)) {
    throw new Error('Each candidate must be an integer from 1 to 50.')
  }
  if (!Number.isInteger(target) || target < 1 || target > 30) throw new Error('The target must be an integer from 1 to 30.')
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

  const push = fields => {
    if (frames.length >= MAX_FRAMES) {
      throw new Error(`Visual trace limit: more than ${MAX_FRAMES} steps. Try fewer or smaller candidates.`)
    }
    frames.push({
      i: null, total: 0, why: '', compare: null, ...fields,
      sorted: [...sorted], path: [...path], res: [...result], nodes: [...nodes], activeNode,
      target,
    })
  }

  function dfs(i, total, parent, depth) {
    const id = nextId++
    nodes.push({ id, parent, depth, i, total, path: [...path] })
    activeNode = id
    push({ phase: 'enter', i, total, activeLine: 4, why: `dfs(i=${i}, total=${total}) must first decide whether its own total already equals the target.`, message: `Call dfs(i=${i}, total=${total}) with path [${path.join(', ')}].` })
    push({ phase: 'enter', i, total, activeLine: 5, why: `The total ${total} is compared with the target ${target}; only an exact match makes the current path a combination.`, message: `Is total ${total} equal to the target ${target}?`,
      compare: { left: { label: 'Running total', value: total }, right: { label: 'Target', value: target }, op: total === target ? '=' : '≠', verdict: total === target ? 'Equal, so the path is a combination.' : 'Not equal, so the search continues.' } })

    if (total === target) {
      result.push([...path])
      push({ phase: 'found', i, total, activeLine: 6, why: `The total ${total} equals ${target}, so the path [${path.join(', ')}] is a valid combination and must be recorded.`, message: `Target reached. Record [${path.join(', ')}].` })
      push({ phase: 'found', i, total, activeLine: 7, why: `Extending a path that already sums to ${target} could only overshoot, so this branch returns.`, message: 'Return: this branch is complete.' })
      return
    }

    const outOfRange = i >= sorted.length || total > target
    push({
      phase: 'bound', i, total, activeLine: 8,
      why: outOfRange ? `With i=${i} and ${sorted.length} candidates, or total ${total} above ${target}, no extension can reach the target.` : `i=${i} is inside the array and total ${total} has not passed ${target}, so candidates[${i}] = ${sorted[i]} is worth trying.`,
      message: outOfRange
        ? `Stop: i=${i} is past the candidates or total ${total} exceeds ${target}.`
        : `Within bounds: candidates[${i}] = ${sorted[i]} can be used.`,
      compare: { left: { label: 'Running total', value: total }, right: { label: 'Target', value: target }, op: total > target ? '>' : '<=', verdict: outOfRange ? 'Out of bounds, so this call stops.' : 'Still within bounds, so the candidate may be used.' },
    })
    if (outOfRange) return

    path.push(sorted[i])
    push({ phase: 'include', i, total, activeLine: 9, why: `Choosing index ${i} means adding ${sorted[i]} to the path, so this branch uses that index exactly once.`, message: `Append ${sorted[i]}: path is now [${path.join(', ')}].` })
    push({ phase: 'include', i, total, activeLine: 10, why: `The recursion continues from index ${i + 1}, so candidates[${i}] cannot be reused; the total grows from ${total} to ${total + sorted[i]}.`, message: `Recurse at index ${i + 1}; the total becomes ${total + sorted[i]}.` })
    dfs(i + 1, total + sorted[i], id, depth + 1)

    activeNode = id
    const removed = path.pop()
    push({ phase: 'exclude', i, total, activeLine: 11, why: `Popping ${removed} restores the path to the state before this choice, so the skip branch starts clean.`, message: `Remove ${removed}: path is back to [${path.join(', ')}].` })

    let skip = i
    push({
      phase: 'skip', i: skip, total, activeLine: 12,
      why: skip + 1 < sorted.length ? `Comparing candidates[${skip + 1}] with candidates[${skip}] shows whether the skip branch would start a repeated combination.` : `candidates[${skip}] is the last value, so there is no later equal value to skip.`,
      message: skip + 1 < sorted.length && sorted[skip + 1] === sorted[skip]
        ? `candidates[${skip + 1}] equals candidates[${skip}] = ${sorted[skip]}; check the next index.`
        : `No equal value follows candidates[${skip}]; nothing to skip.`,
      compare: skip + 1 < sorted.length
        ? { left: { label: `Next candidate`, value: sorted[skip + 1] }, right: { label: 'Current candidate', value: sorted[skip] }, op: sorted[skip + 1] === sorted[skip] ? '=' : '≠', verdict: sorted[skip + 1] === sorted[skip] ? 'Equal, so it is a duplicate to skip.' : 'Different, so there is nothing to skip.' }
        : null,
    })
    while (skip + 1 < sorted.length && sorted[skip + 1] === sorted[skip]) {
      skip++
      push({ phase: 'skip', i: skip, total, activeLine: 12, why: `candidates[${skip}] = ${sorted[skip]} equals the value just used, so starting from it would emit the same combinations again.`, message: `Skip duplicate: candidates[${skip}] = ${sorted[skip]} is passed over.` })
    }
    push({ phase: 'exclude', i: skip, total, activeLine: 13, why: `Recursing from index ${skip + 1} leaves every ${sorted[skip]} out of this branch, so no duplicate branch is explored.`, message: `Recurse at index ${skip + 1}, leaving every ${sorted[skip]} out.` })
    dfs(skip + 1, total, id, depth + 1)
  }

  push({ phase: 'init', activeLine: 2, why: 'Sorting places equal candidates next to each other, which is what makes skipping duplicates a single forward scan.', message: `Sort the candidates: [${sorted.join(', ')}].` })
  push({ phase: 'init', activeLine: 3, why: 'The result list must exist before any call can record a combination.', message: 'Start with an empty result list.' })
  push({ phase: 'enter', i: 0, total: 0, activeLine: 14, why: 'The search begins at index 0 with an empty path and total 0, so every combination is reached from here.', message: 'Initial call dfs(0, empty path, 0).' })
  dfs(0, 0, null, 0)
  activeNode = null
  push({ phase: 'done', activeLine: 15, why: `Every branch has returned, so the ${result.length} recorded combination${result.length === 1 ? '' : 's'} are the full distinct answer.`, message: `Search complete: ${result.length} combination${result.length === 1 ? '' : 's'}.` })
  return { input: { candidates: [...candidates], target }, result: result.map(combo => [...combo]), frames }
}

export const code = [
  'FUNCTION combinationSum2(candidates, target)',
  '  sort candidates ascending',
  '  result ← empty list',
  '  FUNCTION dfs(i, path, total)',
  '    IF total = target THEN',
  '      ADD a copy of path TO result',
  '      RETURN',
  '    IF i ≥ length(candidates) OR total > target THEN RETURN',
  '    APPEND candidates[i] TO path',
  '    dfs(i + 1, path, total + candidates[i])',
  '    REMOVE the last item FROM path',
  '    WHILE candidates[i + 1] equals candidates[i]: i ← i + 1',
  '    dfs(i + 1, path, total)',
  '  dfs(0, empty path, 0)',
  '  RETURN result',
]

export const python = `def combination_sum2(candidates, target):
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
        dfs(i + 1, total + candidates[i])
        path.pop()
        while i + 1 < len(candidates) and candidates[i + 1] == candidates[i]:
            i += 1
        dfs(i + 1, total)
    dfs(0, 0)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12, 11: 13, 12: 14, 13: 16, 14: 17, 15: 18 }
