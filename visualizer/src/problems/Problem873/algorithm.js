export const code = `map each value in arr to its index
let n be the length of arr
let dp[j][k] be 2 for every pair j < k
let best be 0
for each k from 0 to n - 1, do
  for each j from 0 to k - 1, do
    let need be arr[k] - arr[j]
    let i be the index of need in the map, or -1 if need is absent
    if i is at least 0 and less than j, then
      set dp[j][k] to dp[i][j] + 1, and set best to the larger of best and dp[j][k]
    otherwise, leave dp[j][k] at 2
return best, which is 0 when no chain of length 3 exists`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = (s) => code.findIndex((c) => c.text.includes(s)) + 1

export const python = `def len_longest_fib_subseq(arr):
    idx = {v: i for i, v in enumerate(arr)}
    n = len(arr)
    dp = [[2] * n for _ in range(n)]
    best = 0
    for k in range(n):
        for j in range(k):
            i = idx.get(arr[k] - arr[j], -1)
            if 0 <= i < j:
                dp[j][k] = dp[i][j] + 1
                best = max(best, dp[j][k])
    return best
`

export function parseInput(text) {
  let a
  try { a = JSON.parse(text) } catch { throw new Error('Input must be a JSON array of strictly increasing positive integers.') }
  if (!Array.isArray(a) || a.length < 3 || a.length > 16) throw new Error('arr must have 3 to 16 elements (visualization cap).')
  if (!a.every((x) => Number.isInteger(x) && x >= 1 && x <= 1000000000)) throw new Error('arr values must be integers in [1, 1e9].')
  for (let i = 1; i < a.length; i++) if (a[i] <= a[i - 1]) throw new Error('arr must be strictly increasing.')
  return [...a]
}

export function buildTrace(arr) {
  const n = arr.length
  const idx = new Map(arr.map((v, i) => [v, i]))
  const dp = Array.from({ length: n }, () => Array(n).fill(2))
  let best = 0
  const frames = []
  const push = (phase, activeLine, message, extra = {}) => frames.push({ phase, activeLine, message, dp: dp.map((r) => [...r]), best, j: -1, k: -1, i: -1, ...extra })
  push('start', L('map each value in arr'), 'Every pair is a Fibonacci-like sequence of length 2, so dp starts at 2. dp[j][k] is the longest chain ending with arr[j], arr[k].', {
    pythonLine: 2,
    why: 'We check each pair (arr[j], arr[k]) and repeat until every pair has been tried, keeping the longest chain found. Every pair starts with length 2, and the value-to-index map lets us find a needed predecessor quickly.',
  })
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < k; j++) {
      const need = arr[k] - arr[j]
      const i = idx.has(need) ? idx.get(need) : -1
      push('lookup', L('the index of need'), `Chain ends (${arr[j]}, ${arr[k]}): the previous element must be ${arr[k]} - ${arr[j]} = ${need}${i >= 0 ? ` (found at index ${i})` : ' (not in arr)'}.`, {
        j, k, i, pythonLine: 8,
        why: `For the pair (${arr[j]}, ${arr[k]}), a Fibonacci-like chain needs ${need} just before ${arr[j]}. We look that value up in the index map.`,
      })
      if (i >= 0 && i < j) {
        dp[j][k] = dp[i][j] + 1
        best = Math.max(best, dp[j][k])
        push('extend', L('set dp[j][k]'), `${need} sits at index ${i} before ${j}, so extend the chain ending (${arr[i]}, ${arr[j]}): dp[${j}][${k}] = ${dp[j][k]}. best = ${best}.`, {
          j, k, i, pythonLine: 10,
          why: `${need} sits at index ${i}, which is before ${j}, so it can come first in the chain. The chain grows by one: dp[${j}][${k}] = ${dp[j][k]}.`,
          compare: { left: { label: `Index of ${need}`, value: i }, right: { label: `Index j`, value: j }, op: '<', verdict: 'The predecessor comes before arr[j], so the chain extends.' },
        })
      } else if (i >= 0) {
        push('skip', L('is at least 0'), `Index ${i} is not before j=${j}, so ${need} cannot precede ${arr[j]} in an increasing chain; the pair stays at 2.`, {
          j, k, i, pythonLine: 9,
          why: `${need} exists, but at index ${i}, which is not before ${j}. Using it would break the increasing order, so this pair stays at length 2.`,
          compare: { left: { label: `Index of ${need}`, value: i }, right: { label: `Index j`, value: j }, op: '>=', verdict: 'Not before arr[j], so no chain can be extended here.' },
        })
      } else {
        push('skip', L('is at least 0'), `No valid predecessor, so the pair stays at length 2.`, {
          j, k, i, pythonLine: 9,
          why: `${need} is not in arr at all, so no earlier element can form a chain with (${arr[j]}, ${arr[k]}). The pair stays at length 2.`,
        })
      }
    }
  }
  push('done', L('return best'), best >= 3 ? `Done: the longest Fibonacci-like subsequence has length ${best}.` : 'Done: no chain of length 3 exists, so the answer is 0.', {
    pythonLine: 12,
    why: best >= 3 ? `The loop stops here because every pair has been checked. The longest chain has length ${best}.` : 'The loop stops here because every pair has been checked and none extended past length 2, so the answer is 0.',
  })
  return { input: arr, result: best, frames }
}
