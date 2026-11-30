// Counting DP: dp[k] is the number of structurally different BSTs that store k keys.
// Each size i is built from smaller sizes: choose root j, left gets j-1 keys, right gets i-j keys.
export const phases = [
  { id: 'init', label: 'Base cases', description: 'An empty tree and a single node each have exactly one shape.' },
  { id: 'outer', label: 'Next size', description: 'Start counting the shapes for i keys, beginning at zero.' },
  { id: 'term', label: 'Choose root', description: 'Root j leaves j-1 keys on the left and i-j on the right, so the shape counts multiply.' },
  { id: 'commit', label: 'Size complete', description: 'Every root choice has been added, so dp[i] is final.' },
  { id: 'done', label: 'Complete', description: 'dp[n] is the number of shapes for n keys.' },
]

// Official constraint: n is an integer from 1 to 19.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a whole number.')
  const n = Number(raw)
  if (n < 1 || n > 19) throw new Error('n must be between 1 and 19.')
  return n
}

export function buildTrace(n) {
  const dp = new Array(n + 1).fill(0)
  const filled = new Array(n + 1).fill(false)
  const frames = []
  const push = fields => frames.push({ ...fields, dp: [...dp], filled: [...filled] })

  dp[0] = 1
  filled[0] = true
  dp[1] = 1
  filled[1] = true
  push({ phase: 'init', activeLine: 3, why: 'An empty tree and a one-node tree each have exactly one shape, so dp[0] and dp[1] start at 1 and seed every larger count.', i: null, j: null, left: null, right: null, term: null,
    expr: 'dp[0] = dp[1] = 1',
    message: `Base cases: dp[0] = 1 (empty tree) and dp[1] = 1 (one node). Building up to dp[${n}].` })

  for (let i = 2; i <= n; i++) {
    push({ phase: 'outer', activeLine: 4, why: `Size ${i} is still at or below n = ${n}, so its count is built from scratch by trying roots 1..${i}.`, i, j: null, left: null, right: null, term: null,
      compare: { left: { label: 'Size', value: i }, right: { label: 'n', value: n }, op: '<=', verdict: `${i} <= ${n}, so size ${i} still needs a count.` },
      expr: `dp[${i}] = 0`,
      message: `Count the shapes for ${i} keys by trying every root value 1..${i}.` })
    for (let j = 1; j <= i; j++) {
      const left = j - 1
      const right = i - j
      const leftCount = dp[left]
      const rightCount = dp[right]
      const term = leftCount * rightCount
      const before = dp[i]
      dp[i] += term
      push({ phase: 'term', activeLine: 6, i, j, left, right, term, why: `Root ${j} leaves ${left} keys on the left and ${right} on the right, so the shapes on the two sides multiply: ${leftCount} × ${rightCount}.`, compare: { left: { label: 'Root', value: j }, right: { label: 'Keys', value: i }, op: '<=', verdict: `${j} <= ${i}, so root ${j} is a valid choice among ${i} keys.` },
        expr: `dp[${i}] += dp[${left}] * dp[${right}] = ${leftCount} * ${rightCount} = ${term}`,
        message: `Root ${j}: left has ${left} keys (dp[${left}] = ${leftCount}), right has ${right} keys (dp[${right}] = ${rightCount}). dp[${i}] = ${before} + ${term} = ${dp[i]}.` })
    }
    filled[i] = true
    push({ phase: 'commit', activeLine: 7, why: `All ${i} root choices for size ${i} are added, so dp[${i}] = ${dp[i]} is final and later sizes can use it.`, i, j: null, left: null, right: null, term: null,
      expr: `dp[${i}] = ${dp[i]}`,
      message: `dp[${i}] = ${dp[i]}: there are ${dp[i]} structurally different BSTs over ${i} keys.` })
  }

  push({ phase: 'done', activeLine: 8, why: `The loop stops after size ${n}, so dp[${n}] = ${dp[n]} is the count for all ${n} keys.`, i: n, j: null, left: null, right: null, term: null,
    expr: `return dp[${n}] = ${dp[n]}`,
    message: `Done: dp[${n}] = ${dp[n]} distinct BST shapes.` })
  return { input: n, result: dp[n], frames }
}

export const code = [
  'FUNCTION numTrees(n)',
  '  dp ← array of n + 1 zeros',
  '  dp[0] ← 1 and dp[1] ← 1',
  '  FOR i FROM 2 TO n',
  '    FOR j FROM 1 TO i',
  '      dp[i] ← dp[i] + dp[j-1] × dp[i-j]',
  '    (dp[i] is now complete)',
  '  RETURN dp[n]',
]

export const python = `def num_trees(n):
    dp = [0] * (n + 1)
    dp[0] = dp[1] = 1
    for i in range(2, n + 1):
        for j in range(1, i + 1):
            dp[i] += dp[j - 1] * dp[i - j]
        # dp[i] is now complete
    return dp[n]`

// Pseudocode line -> Python line. The two views have the same structure line for line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
