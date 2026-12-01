// Two-dimensional 0/1 knapsack. dp[i][j] is the most strings that fit within i zeros and j ones.
// Each string is an item with a zero cost and a one cost. Capacities go down so one string
// is counted at most once per pass.

export const phases = [
  { id: 'setup', label: 'Table', description: 'Create a (m+1) by (n+1) table of zeros: no strings chosen yet.' },
  { id: 'item', label: 'Count string', description: 'Count the zeros and ones in the next string, which costs that many of each budget.' },
  { id: 'skip', label: 'Does not fit', description: 'The string needs more zeros or ones than the budget allows, so no cell changes.' },
  { id: 'cell', label: 'Update cell', description: 'Compare keeping the old count with taking this string on top of the best count for the leftover budget.' },
  { id: 'done', label: 'Complete', description: 'Return dp[m][n], the best count for the full budget.' },
]

// Visual limits only: the solver itself is not capped at these sizes.
export const VISUAL_MAX_STRINGS = 8
export const VISUAL_MAX_BUDGET = 8

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object, for example {"strs":["10","0"],"m":1,"n":1}.')
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.strs)) throw new Error('Enter an object with a strs array.')
  if (data.strs.length === 0) throw new Error('strs must contain at least one string.')
  if (data.strs.length > VISUAL_MAX_STRINGS) throw new Error(`Visual limit: at most ${VISUAL_MAX_STRINGS} strings are drawn.`)
  data.strs.forEach(value => {
    if (typeof value !== 'string' || !/^[01]*$/.test(value)) throw new Error('Every string must contain only the characters 0 and 1.')
  })
  for (const key of ['m', 'n']) {
    if (!Number.isInteger(data[key]) || data[key] < 0) throw new Error(`${key} must be a whole number, 0 or more.`)
    if (data[key] > VISUAL_MAX_BUDGET) throw new Error(`Visual limit: ${key} up to ${VISUAL_MAX_BUDGET} is drawn.`)
  }
  return { strs: data.strs, m: data.m, n: data.n }
}

export function buildTrace({ strs, m, n }) {
  const frames = []
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const snapshot = () => dp.map(row => [...row])
  const push = fields => frames.push({ dp: snapshot(), m, n, item: null, text: null, zeros: null, ones: null, i: null, j: null, before: null, candidate: null, after: null, changed: false, activeLine: 2, ...fields })

  push({ phase: 'setup', why: `We go through the strings one at a time and repeat for each. The idea: dp[i][j] holds the most strings that fit in i zeros and j ones, so the answer is dp[${m}][${n}] at the end.`, compare: null, message: `Budget: at most ${m} zeros and ${n} ones.` })
  strs.forEach((text, item) => {
    const zeros = [...text].filter(char => char === '0').length
    const ones = text.length - zeros
    push({ phase: 'item', item, text, zeros, ones, activeLine: 5,
      why: `"${text}" is string ${item + 1} of ${strs.length}. It costs ${zeros} zero${zeros === 1 ? '' : 's'} and ${ones} one${ones === 1 ? '' : 's'}, which is what it takes from the budget if chosen.`,
      compare: null, message: `"${text}" costs ${zeros} zero${zeros === 1 ? '' : 's'} and ${ones} one${ones === 1 ? '' : 's'}.` })
    if (zeros > m || ones > n) {
      push({ phase: 'skip', item, text, zeros, ones, activeLine: 6,
        why: `The loop stops for this string here because it needs ${zeros} zeros and ${ones} ones, which is more than the budget ${m} and ${n}. It can never be chosen, so the table is left alone.`,
        compare: { left: { label: 'Zeros needed', value: zeros }, right: { label: 'Zero budget', value: m }, op: zeros > m ? '>' : '<=', verdict: zeros > m ? 'Too many zeros for the budget.' : 'Zeros fit; the ones decide.' },
        message: `"${text}" does not fit the whole budget, so the table keeps its values.` })
      return
    }
    for (let i = m; i >= zeros; i--) {
      for (let j = n; j >= ones; j--) {
        const before = dp[i][j]
        const candidate = dp[i - zeros][j - ones] + 1
        dp[i][j] = Math.max(before, candidate)
        push({ phase: 'cell', item, text, zeros, ones, i, j, before, candidate, after: dp[i][j], changed: candidate > before, activeLine: 8,
          why: `Cell (${i}, ${j}) can either keep its old count ${before}, or take "${text}" on top of the best for the leftover budget (${i - zeros}, ${j - ones}), which gives ${candidate}. The larger one is kept.`,
          compare: { left: { label: 'Taking it', value: candidate }, right: { label: 'Keeping', value: before }, op: candidate > before ? '>' : '<=', verdict: candidate > before ? 'Taking it is better, so the cell grows.' : 'Keeping the old count is at least as good.' },
          message: `dp[${i}][${j}]: max(${before}, dp[${i - zeros}][${j - ones}] + 1 = ${candidate}) = ${dp[i][j]}.` })
      }
    }
  })
  const result = dp[m][n]
  push({ phase: 'done', i: m, j: n, activeLine: 9,
    why: `The loop stops here because every string has been considered. The full budget cell dp[${m}][${n}] holds ${result}, which is the answer.`,
    compare: null, message: `Done: dp[${m}][${n}] = ${result} strings fit.` })
  return { input: { strs, m, n }, result, frames }
}

export const code = [
  'FUNCTION findMaxForm(strs, m, n)',
  '  dp ← (m+1) by (n+1) table of 0',
  '  FOR EACH s IN strs',
  '    zeros ← count of "0" in s',
  '    ones ← length(s) - zeros',
  '    FOR i FROM m DOWN TO zeros',
  '      FOR j FROM n DOWN TO ones',
  '        dp[i][j] ← max(dp[i][j], dp[i - zeros][j - ones] + 1)',
  '  RETURN dp[m][n]',
]

export const python = `def find_max_form(strs, m, n):
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for s in strs:
        zeros = s.count('0')
        ones = len(s) - zeros
        for i in range(m, zeros - 1, -1):
            for j in range(n, ones - 1, -1):
                dp[i][j] = max(dp[i][j], dp[i - zeros][j - ones] + 1)
    return dp[m][n]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
