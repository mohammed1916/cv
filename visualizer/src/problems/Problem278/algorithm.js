// Binary search over versions 1..n with the hidden predicate isBadVersion(v).
// Bad versions are monotone: every version from the first bad one onward is bad.
export const phases = [
  { id: 'init', label: 'Start', description: 'The first bad version lies somewhere in [lo, hi] = [1, n].' },
  { id: 'probe', label: 'Probe mid', description: 'Ask the hidden API about the middle version.' },
  { id: 'bad', label: 'Bad: keep left', description: 'mid is bad, so the first bad version is mid or earlier: hi = mid. Keep mid in the window.' },
  { id: 'good', label: 'Good: keep right', description: 'mid is good, so the first bad version is after mid: lo = mid + 1.' },
  { id: 'done', label: 'Complete', description: 'lo = hi is the first bad version.' },
]

// Input is "n,bad". Official constraints, checked against local-reference/leetcode/raw/first-bad-version.json:
// 1 <= bad <= n <= 2^31 - 1. The hidden bad value is never shown in the trace frames.
export function parseInput(text) {
  const body = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '')
  const parts = body.split(',').map(part => part.trim())
  if (parts.length !== 2) throw new Error('Enter two numbers: n and the first bad version, such as "83,57".')
  const [n, bad] = parts.map(part => {
    if (!/^\d+$/.test(part)) throw new Error(`"${part}" is not a whole number.`)
    return Number(part)
  })
  if (n < 1 || n > 2147483647) throw new Error('n must be between 1 and 2^31 - 1.')
  if (bad < 1 || bad > n) throw new Error('bad must satisfy 1 <= bad <= n.')
  return { n, bad }
}

export function buildTrace({ n, bad }) {
  const frames = []
  const probes = []
  let apiCalls = 0
  const isBadVersion = version => {
    apiCalls++
    return version >= bad
  }
  const push = fields => frames.push({ n, apiCalls, probes: probes.map(probe => ({ ...probe })), ...fields })

  let lo = 1
  let hi = n
  push({ phase: 'init', activeLine: 2, lo, hi, mid: null, isBad: null, output: null,
    message: `Search versions ${lo} to ${hi} for the first bad version.` })
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2)
    push({ phase: 'probe', activeLine: 4, lo, hi, mid, isBad: null, output: null,
      message: `mid = ${lo} + (${hi} − ${lo}) ÷ 2 = ${mid}. Ask isBadVersion(${mid}).` })
    const result = isBadVersion(mid)
    probes.push({ version: mid, isBad: result })
    if (result) {
      hi = mid
      push({ phase: 'bad', activeLine: 5, lo, hi, mid, isBad: true, output: null,
        message: `isBadVersion(${mid}) is true, so the first bad version is ${mid} or earlier. hi = ${hi}.` })
    } else {
      lo = mid + 1
      push({ phase: 'good', activeLine: 6, lo, hi, mid, isBad: false, output: null,
        message: `isBadVersion(${mid}) is false, so the first bad version is after ${mid}. lo = ${lo}.` })
    }
  }
  push({ phase: 'done', activeLine: 7, lo, hi, mid: null, isBad: null, output: lo,
    message: `lo = hi = ${lo}, so version ${lo} is the first bad version after ${apiCalls} API calls.` })
  return { input: { n, bad }, result: lo, frames }
}

export const code = [
  'FUNCTION firstBadVersion(n)',
  '  lo ← 1, hi ← n',
  '  WHILE lo < hi DO',
  '    mid ← lo + ⌊(hi − lo) / 2⌋',
  '    IF isBadVersion(mid) THEN hi ← mid',
  '    ELSE lo ← mid + 1',
  '  RETURN lo',
]

export const python = `def first_bad_version(n):
    lo, hi = 1, n
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if is_bad_version(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 8, 7: 9 }
