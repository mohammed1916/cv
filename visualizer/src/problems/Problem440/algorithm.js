// Walk the implicit prefix tree of decimal numbers: count how many values lie under a prefix,
// then skip that whole subtree or descend one level.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the prefix 1 with k - 1 values still to pass.' },
  { id: 'count', label: 'Count subtree', description: 'Count the integers from 1 to n that begin with the current prefix, level by level.' },
  { id: 'skip', label: 'Skip subtree', description: 'The subtree holds no more than the remaining rank, so jump to the next sibling prefix.' },
  { id: 'descend', label: 'Descend', description: 'The answer lies inside this subtree, so move to its first child (prefix times 10).' },
  { id: 'complete', label: 'Complete', description: 'No values remain to pass, so the current prefix is the k-th number.' },
]

// Official constraints (checked against the local statement): 1 <= k <= n <= 10^9.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with integer fields "n" and "k".')
  }
  if (!data || !Number.isInteger(data.n) || !Number.isInteger(data.k)) throw new Error('The input needs integer fields "n" and "k".')
  if (data.n < 1 || data.n > 1000000000) throw new Error('n must be between 1 and 10^9.')
  if (data.k < 1 || data.k > data.n) throw new Error('k must satisfy 1 <= k <= n.')
  return { n: data.n, k: data.k }
}

// Count of integers in [1, n] whose decimal form starts with prefix, with the per-level ranges.
export function countUnder(prefix, n) {
  const levels = []
  let count = 0
  let first = prefix
  let last = prefix
  while (first <= n) {
    const levelCount = Math.min(last, n) - first + 1
    levels.push({ first, last: Math.min(last, n), count: levelCount })
    count += levelCount
    first *= 10
    last = last * 10 + 9
  }
  return { count, levels }
}

export function buildTrace({ n, k }) {
  const frames = []
  let cur = 1
  let remaining = k - 1
  const push = fields => frames.push({ steps: null, levels: [], ...fields, cur, remaining, n, k })

  push({ phase: 'init', activeLine: 2,
    why: `We walk the prefix tree and repeat one check until no values remain to pass. Each check counts the numbers under the current prefix. Start at prefix 1 with ${remaining} value(s) to pass.`,
    message: `Start at prefix 1 with ${remaining} value(s) to pass.` })
  push({ phase: 'init', activeLine: 3,
    why: `Passing the first number, 1, is free because we are counting the k-th one, so ${k} - 1 = ${remaining} values remain to pass.`,
    message: `remaining = k - 1 = ${remaining}.` })

  while (remaining > 0) {
    const { count: steps, levels } = countUnder(cur, n)
    push({ phase: 'count', activeLine: 5, steps, levels,
      compare: { left: { label: `Values under ${cur}`, value: steps }, right: { label: 'Remaining to pass', value: remaining }, op: steps <= remaining ? '<=' : '>', verdict: steps <= remaining ? 'The whole subtree is passed in one jump.' : 'The answer is inside this subtree, so we go down.' },
      why: `Prefix ${cur} has ${steps} numbers in [1, ${n}] that start with it. Comparing that count with the ${remaining} values still to pass tells us whether the answer is inside this subtree.`,
      message: `Prefix ${cur} has ${steps} value(s) in [1, ${n}] (remaining ${remaining}).` })
    if (steps <= remaining) {
      cur += 1
      remaining -= steps
      push({ phase: 'skip', activeLine: 7, steps,
        why: `The subtree of ${cur - 1} holds ${steps} values, which is no more than the rank left, so all of them are passed. We move to the next sibling prefix ${cur}, and remaining drops to ${remaining}.`,
        message: `${steps} <= ${remaining + steps}: skip that subtree; next prefix ${cur}, remaining ${remaining}.` })
    } else {
      cur *= 10
      remaining -= 1
      push({ phase: 'descend', activeLine: 8, steps,
        why: `The subtree holds ${steps} values, more than the rank left, so the answer is inside it. We step onto its first child ${cur} and pass only that child itself, so remaining drops to ${remaining}.`,
        message: `${steps} > ${remaining + 1}: descend to prefix ${cur}, remaining ${remaining}.` })
    }
  }

  push({ phase: 'complete', activeLine: 9, steps: null, levels: [],
    why: `The loop stops here because remaining is 0, so no values are left to pass. The current prefix ${cur} is the ${k}-th number in lexicographic order.`,
    message: `Done: the ${k}-th number is ${cur}.` })
  return { input: { n, k }, result: cur, frames }
}

export const code = [
  'FUNCTION findKthNumber(n, k)',
  '  cur ← 1',
  '  remaining ← k - 1',
  '  WHILE remaining > 0',
  '    steps ← countUnder(cur, n)',
  '    IF steps ≤ remaining THEN',
  '      cur ← cur + 1; remaining ← remaining - steps',
  '    ELSE cur ← cur × 10; remaining ← remaining - 1',
  '  RETURN cur',
  'FUNCTION countUnder(prefix, n)',
  '  count ← 0; first ← prefix; last ← prefix',
  '  WHILE first ≤ n',
  '    count ← count + min(last, n) - first + 1',
  '    first ← first × 10; last ← last × 10 + 9',
  '  RETURN count',
]

export const python = `def find_kth_number(n, k):
    def count_under(prefix, n):
        count = 0
        first = last = prefix
        while first <= n:
            count += min(last, n) - first + 1
            first *= 10
            last = last * 10 + 9
        return count
    cur = 1
    remaining = k - 1
    while remaining > 0:
        steps = count_under(cur, n)
        if steps <= remaining:
            cur += 1
            remaining -= steps
        else:
            cur *= 10
            remaining -= 1
    return cur`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 10, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 8: 18, 9: 20, 10: 2, 11: 3, 12: 5, 13: 6, 14: 7, 15: 9 }
