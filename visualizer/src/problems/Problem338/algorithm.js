// Counting bits: dp[i] = dp[i >> 1] + (i & 1). Removing the lowest bit of i gives a smaller index
// whose count is already known, so each value reuses one earlier answer.

// Visual limit (not a solver limit): every frame stores a full dp snapshot, so the workspace
// accepts n up to this value. buildTrace and countBits accept any non-negative n.
export const VISUAL_LIMIT = 20

export const phases = [
  { id: 'init', label: 'Start', description: 'Create dp with n + 1 zeros. dp[0] = 0 because zero has no set bits.' },
  { id: 'fill', label: 'Fill', description: 'Set dp[i] from dp[i >> 1] plus the lowest bit of i.' },
  { id: 'done', label: 'Complete', description: 'Every index from 0 to n now holds its count of 1 bits.' },
]

// Official range 0 <= n <= 10^5 has not been verified against a local source, so it is not enforced here.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a non-negative integer.')
  const n = Number(raw)
  if (n > VISUAL_LIMIT) throw new Error(`Visual limit: n must be at most ${VISUAL_LIMIT} in this view.`)
  return n
}

// Solver logic, not limited by the visual range.
export function countBits(n) {
  const dp = new Array(n + 1).fill(0)
  for (let i = 1; i <= n; i++) dp[i] = dp[i >> 1] + (i & 1)
  return dp
}

export function buildTrace(n) {
  const frames = []
  const dp = new Array(n + 1).fill(0)
  frames.push({
    phase: 'init', i: 0, half: null, lsb: null, binary: '0', dp: [...dp], activeLine: 2, why: 'Each count is built from a smaller index. Dropping the last bit of i gives half = i >> 1, whose count is already known, so we reuse it.',
    message: `Create dp with ${n + 1} zero(s). dp[0] = 0 because zero has no set bits.`,
  })
  for (let i = 1; i <= n; i++) {
    const half = i >> 1
    const lsb = i & 1
    dp[i] = dp[half] + lsb
    frames.push({
      phase: 'fill', i, half, lsb, binary: i.toString(2), dp: [...dp], activeLine: 4, why: `${i} is ${i.toString(2)} in binary. Dropping its last bit gives ${half}, whose count is ${dp[half]}. Adding the last bit ${lsb} gives the count for ${i}.`,
      message: `dp[${i}] = dp[${half}] + (${i} & 1) = ${dp[half]} + ${lsb} = ${dp[i]}  (${i} is ${i.toString(2)} in binary).`,
    })
  }
  frames.push({
    phase: 'done', i: n, half: null, lsb: null, binary: null, dp: [...dp], activeLine: 5, why: `The loop stops here because i has reached n = ${n}. Every index from 0 to ${n} now has its count.`,
    message: `Done. dp = [${dp.join(', ')}].`,
  })
  return { input: n, result: dp, frames }
}

export const code = [
  'FUNCTION countBits(n)',
  '  dp ← array of n + 1 zeros',
  '  FOR i FROM 1 TO n',
  '    dp[i] ← dp[i >> 1] + (i AND 1)',
  '  RETURN dp',
]

export const python = `def count_bits(n):
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        dp[i] = dp[i >> 1] + (i & 1)
    return dp`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5 }
