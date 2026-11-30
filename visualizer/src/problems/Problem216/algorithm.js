// Combination Sum III: backtracking over digits 1-9 with a fixed count k and target n.
// Each digit is used at most once, and digits are tried in ascending order.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty result and the full target n.' },
  { id: 'enter', label: 'Enter call', description: 'Look at the current path, the next allowed start digit and the remaining sum.' },
  { id: 'record', label: 'Record', description: 'The path has k digits and sums exactly to n, so record a copy.' },
  { id: 'reject', label: 'Reject', description: 'The path has k digits but its sum is not n, so it is discarded.' },
  { id: 'prune', label: 'Prune', description: 'The remaining sum is not positive, and adding digits can only increase the total.' },
  { id: 'choose', label: 'Choose digit', description: 'Append one digit and explore the rest with larger digits only.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the digit and try the next one.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded combination.' },
]

// Official constraints: 2 <= k <= 9 and 1 <= n <= 60.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"k": 3, "n": 7}.')
  }
  if (!parsed || typeof parsed !== 'object') throw new Error('Enter an object with k and n.')
  const { k, n } = parsed
  if (!Number.isInteger(k) || k < 2 || k > 9) throw new Error('k must be an integer from 2 through 9.')
  if (!Number.isInteger(n) || n < 1 || n > 60) throw new Error('n must be an integer from 1 through 60.')
  return { k, n }
}

export function buildTrace({ k, n }) {
  const result = []
  const path = []
  const frames = []
  const emit = fields => frames.push({ k, n, path: [...path], result: result.map(combo => [...combo]), digit: null, remaining: null, start: null, why: '', compare: null, ...fields })

  emit({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every digit choice has been tried or cut off. Here the path is empty, we need ${k} digits, and the target sum is ${n}.`, message: `Find combinations of ${k} distinct digits from 1–9 that sum to ${n}.` })

  function explore(start, remaining) {
    const full = path.length === k
    emit({ phase: 'enter', activeLine: 4, start, remaining,
      why: `The path has ${path.length} digit${path.length === 1 ? '' : 's'} and needs ${k}. The remaining sum is ${remaining}, so the next digit must be at least ${start}.`,
      compare: { left: { label: 'Path length', value: path.length }, right: { label: 'Needed k', value: k }, op: full ? '=' : '<', verdict: full ? 'Full, so check the sum.' : 'Not full, so keep choosing digits.' },
      message: `Path has ${path.length} of ${k} digits, remaining sum ${remaining}, next digits start at ${start}.` })
    if (path.length === k) {
      if (remaining === 0) {
        result.push([...path])
        emit({ phase: 'record', activeLine: 5, start, remaining,
          why: `The path has ${k} digits and the remaining sum is 0, so its digits add up to ${n}. The loop stops here for this call, and a copy is saved.`,
          compare: { left: { label: 'Remaining', value: remaining }, right: { label: 'Target reached', value: 0 }, op: '=', verdict: 'Exactly zero, so this path is a match.' }, message: `Path [${path.join(', ')}] has ${k} digits and sums to ${n}: record it.` })
      } else {
        emit({ phase: 'reject', activeLine: 6, start, remaining,
          why: `The path has ${k} digits but the remaining sum is ${remaining}, not 0, so the sum is not ${n}. This call stops here and the path is thrown away.`,
          compare: { left: { label: 'Remaining', value: remaining }, right: { label: 'Target reached', value: 0 }, op: '≠', verdict: 'Not zero, so reject.' }, message: `Path [${path.join(', ')}] has ${k} digits but remaining is ${remaining}: reject.` })
      }
      return
    }
    if (remaining <= 0) {
      emit({ phase: 'prune', activeLine: 7, start, remaining,
        why: `The remaining sum is ${remaining}, which is not positive. Every digit adds at least 1 to the path, so more digits cannot bring the sum back down. The loop stops here and this branch is pruned.`,
        compare: { left: { label: 'Remaining', value: remaining }, right: { label: 'Positive bound', value: 0 }, op: '≤', verdict: 'Not positive, so prune this branch.' }, message: `Remaining sum ${remaining} is not positive: prune this branch.` })
      return
    }
    for (let digit = start; digit <= 9; digit++) {
      path.push(digit)
      emit({ phase: 'choose', activeLine: 9, start, remaining, digit,
        why: `Digit ${digit} is the next choice in the loop. Taking it leaves a remaining sum of ${remaining - digit}, and the deeper call may only use digits from ${digit + 1} upward.`, message: `Append ${digit}: path [${path.join(', ')}].` })
      explore(digit + 1, remaining - digit)
      path.pop()
      emit({ phase: 'unchoose', activeLine: 11, start, remaining, digit,
        why: `Backtrack: the branch that starts with ${digit} is finished, so ${digit} comes off the path. The next digit in the loop is tried from this same path.`, message: `Remove ${digit}: back to path [${path.join(', ')}].` })
    }
  }

  explore(1, n)
  emit({ phase: 'done', activeLine: 13, why: `The loop stops here because every digit choice from 1 to 9 has been explored. ${result.length} combination${result.length === 1 ? '' : 's'} matched the target ${n}.`, message: `Done. ${result.length} combination${result.length === 1 ? '' : 's'} found.` })
  return { input: { k, n }, result: result.map(combo => [...combo]), frames }
}

export const code = [
  'FUNCTION combinationSum3(k, n)',
  '  result ← empty list',
  '  FUNCTION explore(start, path, remaining)',
  '    IF length(path) = k THEN',
  '      IF remaining = 0 THEN ADD copy of path TO result',
  '      RETURN',
  '    IF remaining ≤ 0 THEN RETURN',
  '    FOR digit FROM start TO 9',
  '      APPEND digit TO path',
  '      explore(digit + 1, path, remaining − digit)',
  '      REMOVE the last digit FROM path',
  '  explore(1, empty path, n)',
  '  RETURN result',
]

export const python = `def combination_sum3(k, n):
    result = []
    def explore(start, path, remaining):
        if len(path) == k:
            if remaining == 0:
                result.append(path[:])
            return
        if remaining <= 0:
            return
        for digit in range(start, 10):
            path.append(digit)
            explore(digit + 1, path, remaining - digit)
            path.pop()
    explore(1, [], n)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 13, 12: 14, 13: 15 }
