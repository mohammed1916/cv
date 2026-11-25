// Ugly Number II: build the ugly sequence in order. Each new ugly number is the smallest of 2 x (next value
// to double), 3 x (next value to triple) and 5 x (next value to multiply by 5). Every pointer whose candidate
// equals the chosen value advances, so equal products are not emitted twice.

export const phases = [
  { id: 'init', label: 'Start', description: 'Seed the sequence with 1. Three pointers start at index 0, one per factor 2, 3 and 5.' },
  { id: 'pick', label: 'Pick smallest', description: 'Compute the three candidates from the pointers and take the smallest.' },
  { id: 'append', label: 'Append', description: 'Append the chosen candidate to the ugly sequence.' },
  { id: 'advance', label: 'Advance pointers', description: 'Every factor whose candidate equals the chosen value moves its pointer forward.' },
  { id: 'done', label: 'Complete', description: 'The nth element of the sequence is the answer.' },
]

// Official constraint (checked against local-reference/leetcode/raw): 1 <= n <= 1690.
const MAX_N = 1690

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let value
  if (raw.startsWith('[')) {
    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      throw new Error('Input must be an integer, or a one-item array such as [10].')
    }
    if (!Array.isArray(parsed) || parsed.length !== 1) throw new Error('Input must be a one-item array such as [10].')
    value = parsed[0]
  } else {
    if (!/^-?\d+$/.test(raw)) throw new Error('Input must be an integer, or a one-item array such as [10].')
    value = Number(raw)
  }
  if (!Number.isInteger(value) || value < 1 || value > MAX_N) throw new Error(`n must be an integer from 1 to ${MAX_N}.`)
  return value
}

export function buildTrace(n) {
  const frames = []
  const ugly = [1]
  const pointers = [0, 0, 0]
  const factors = [2, 3, 5]
  const push = fields => frames.push({
    ugly: [...ugly], pointers: [...pointers], candidates: null, chosen: null, matched: [], output: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: 'Seed with 1; the pointers for 2, 3 and 5 start at index 0.' })
  while (ugly.length < n) {
    const candidates = factors.map((factor, k) => factor * ugly[pointers[k]])
    const next = Math.min(...candidates)
    push({ phase: 'pick', activeLine: 4, candidates, chosen: next, message: `Candidates ${candidates.join(', ')}; the smallest is ${next}.` })

    ugly.push(next)
    push({ phase: 'append', activeLine: 5, candidates, chosen: next, message: `Append ${next} as ugly number #${ugly.length}.` })

    factors.forEach((factor, k) => {
      if (candidates[k] !== next) return
      pointers[k] += 1
      push({
        phase: 'advance', activeLine: 6 + k, candidates, chosen: next, matched: [factor],
        message: `Candidate ${factor} × ${ugly[pointers[k] - 1]} = ${next} matches, so the ${factor} pointer moves to index ${pointers[k]}.`,
      })
    })
  }

  push({ phase: 'done', activeLine: 9, output: ugly.at(-1), message: `The ${n}th ugly number is ${ugly.at(-1)}.` })
  return { input: n, result: ugly.at(-1), frames }
}

export const code = [
  'FUNCTION nthUgly(n)',
  '  ugly ← [1]; i2 ← i3 ← i5 ← 0',
  '  WHILE length(ugly) < n',
  '    next ← min(2·ugly[i2], 3·ugly[i3], 5·ugly[i5])',
  '    APPEND next TO ugly',
  '    IF next = 2·ugly[i2] THEN i2 ← i2 + 1',
  '    IF next = 3·ugly[i3] THEN i3 ← i3 + 1',
  '    IF next = 5·ugly[i5] THEN i5 ← i5 + 1',
  '  RETURN last element of ugly',
]

export const python = `def nth_ugly(n):
    ugly = [1]
    i2 = i3 = i5 = 0
    while len(ugly) < n:
        nxt = min(2 * ugly[i2], 3 * ugly[i3], 5 * ugly[i5])
        ugly.append(nxt)
        if nxt == 2 * ugly[i2]:
            i2 += 1
        if nxt == 3 * ugly[i3]:
            i3 += 1
        if nxt == 5 * ugly[i5]:
            i5 += 1
    return ugly[-1]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 10, 8: 12, 9: 13 }
