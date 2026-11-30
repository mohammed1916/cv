// Dynamic programming: dp[i] is the best product for i split into at least two parts.
// dp[1] = 1 is a base value used only as a factor (a part of size 1 is never worth keeping
// alone). For each split i = j + (i - j), each side may stay whole or use its own best split.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create dp[0..n] with zeros, then set the base case dp[1] = 1.' },
  { id: 'outer', label: 'Next i', description: 'Compute dp[i], the best product for i.' },
  { id: 'try', label: 'Try split', description: 'Split i into j and i - j. Each side contributes the larger of keeping it whole or its dp value.' },
  { id: 'update', label: 'Update', description: 'Keep the larger product found so far for dp[i].' },
  { id: 'done', label: 'Complete', description: 'Return dp[n].' },
]

// Input is a single integer in text, such as 10.
// Official constraint (verified against local-reference/leetcode/raw/integer-break.json): 2 <= n <= 58.
// VISUAL LIMIT: the dp table is drawn in full up to 58 cells, so no further limit is applied.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^-?\d+$/.test(trimmed)) throw new Error('Input must be a single integer such as 10.')
  const n = Number(trimmed)
  if (n < 2 || n > 58) throw new Error('n must be between 2 and 58.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const dp = Array(n + 1).fill(0)
  const emit = fields => frames.push({ n, dp: [...dp], i: 0, j: null, candidate: null, factorA: null, factorB: null, ...fields })

  emit({ phase: 'init', activeLine: 4, why: `We fill dp from small sizes upward and repeat until dp[${n}] is filled. Each dp[i] is built from smaller entries, so the table starts with zeros.`, message: `Initialise dp[0..${n}] with zeros, then set dp[1] = 1.` })
  dp[1] = 1
  emit({ phase: 'init', activeLine: 4, why: 'dp[1] = 1 is the base case. A part of size 1 is only useful as a factor, so its best value is 1.', message: 'dp[1] = 1 is the base case.' })

  for (let i = 2; i <= n; i++) {
    emit({ phase: 'outer', activeLine: 5, i, why: `We compute dp[${i}], the best product for ${i}. Every smaller size already has its entry, so we can try each split of ${i}.`, message: `Compute dp[${i}]: the best product for ${i} split into at least two parts.` })
    for (let j = 1; j < i; j++) {
      const factorA = Math.max(j, dp[j])
      const factorB = Math.max(i - j, dp[i - j])
      const candidate = factorA * factorB
      emit({
        phase: 'try', activeLine: 7, i, j, factorA, factorB, candidate,
        why: `Split ${i} into ${j} and ${i - j}. Each side keeps the larger of its own size and its dp value, so the two sides give ${factorA} and ${factorB}.`,
        message: `Split ${i} = ${j} + ${i - j}. max(${j}, dp[${j}]=${dp[j]}) × max(${i - j}, dp[${i - j}]=${dp[i - j]}) = ${factorA} × ${factorB} = ${candidate}.`,
      })
      const previous = dp[i]
      const improved = candidate > dp[i]
      if (improved) dp[i] = candidate
      emit({
        phase: 'update', activeLine: 8, i, j, factorA, factorB, candidate,
        compare: { left: { label: `Candidate for ${i}`, value: candidate }, right: { label: `Best so far for ${i}`, value: previous }, op: improved ? '>' : '<=', verdict: improved ? 'Larger, so the candidate replaces the best.' : 'Not larger, so the best stays.' },
        why: improved
          ? `The candidate ${candidate} is larger than the best so far, ${previous}, so dp[${i}] becomes ${candidate}.`
          : `The candidate ${candidate} is not larger than the best so far, ${previous}, so dp[${i}] keeps ${previous}.`,
        message: improved
          ? `${candidate} beats the previous best, so dp[${i}] = ${dp[i]}.`
          : `${candidate} does not beat dp[${i}] = ${dp[i]}; keep it.`,
      })
    }
  }

  emit({ phase: 'done', activeLine: 9, i: n, why: `The loop stops here because every size from 2 to ${n} has its best value. dp[${n}] = ${dp[n]} is the answer.`, message: `Done. dp[${n}] = ${dp[n]} is the maximum product for n = ${n}.` })
  return { input: n, result: dp[n], frames }
}

// One pseudocode line per Python line, so frame line numbers match both views.
export const code = [
  'CLASS Solution',
  '  FUNCTION integerBreak(n)',
  '    dp ← array of n + 1 zeros',
  '    dp[1] ← 1',
  '    FOR i FROM 2 TO n',
  '      FOR j FROM 1 TO i − 1',
  '        cand ← max(j, dp[j]) × max(i − j, dp[i − j])',
  '        dp[i] ← max(dp[i], cand)',
  '    RETURN dp[n]',
]

export const python = `class Solution:
    def integerBreak(self, n: int) -> int:
        dp = [0] * (n + 1)
        dp[1] = 1
        for i in range(2, n + 1):
            for j in range(1, i):
                cand = max(j, dp[j]) * max(i - j, dp[i - j])
                dp[i] = max(dp[i], cand)
        return dp[n]`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
