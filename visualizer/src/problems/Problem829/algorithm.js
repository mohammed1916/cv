export function parseInput(text) {
  const n = JSON.parse(text)
  if (!Number.isInteger(n) || n < 1 || n > 10000000) throw new Error('Enter one integer n from 1 to 10,000,000 (visualization cap; LeetCode allows 10^9).')
  return n
}
export function buildTrace(n) {
  let count = 0
  const hits = []
  const frames = [{ phase: 'start', k: 0, count: 0, activeLine: 2, compare: null,
    why: 'We do this step and repeat it for each run length k until the shortest run of that length is too big to fit in n. For each k, we ask whether n can be split into k consecutive numbers.', message: `A run of k consecutive numbers starting at a sums to k*a + k(k-1)/2 = ${n}. Try each length k while the smallest possible run 1+...+k fits.`, pythonLine: 2 }]
  for (let k = 1; k * (k + 1) / 2 <= n; k++) {
    const rest = n - k * (k - 1) / 2
    if (rest % k === 0) {
      count++
      const a = rest / k
      hits.push({ k, a })
      frames.push({ phase: 'hit', k, rest, start: a, count, activeLine: 6,
        why: `For k = ${k}, the remainder ${rest} divides evenly by ${k}. So the start is a = ${a}, and the run ${a}..${a + k - 1} sums to ${n}.`,
        compare: { left: { label: 'Remainder mod k', value: rest % k }, right: { label: 'Required remainder', value: 0 }, op: '=', verdict: 'A whole start exists, so this length works.' }, message: `k = ${k}: ${n} - ${k * (k - 1) / 2} = ${rest} divides by ${k}, so start a = ${a}: ${a}..${a + k - 1}. Count ${count}.`, pythonLine: 7 })
    } else {
      frames.push({ phase: 'miss', k, rest, count, activeLine: 8,
        why: `For k = ${k}, the remainder ${rest} leaves ${rest % k} when divided by ${k}. A start must be a whole number, so no run of length ${k} exists.`,
        compare: { left: { label: 'Remainder mod k', value: rest % k }, right: { label: 'Required remainder', value: 0 }, op: '≠', verdict: 'No whole start exists, so this length is skipped.' }, message: `k = ${k}: ${n} - ${k * (k - 1) / 2} = ${rest} is not divisible by ${k}; no run of this length.`, pythonLine: 6 })
    }
  }
  frames.push({ phase: 'done', k: hits.length ? hits[hits.length - 1].k : 0, count, activeLine: 9, compare: null,
    why: `The loop stops here because the next length's smallest run, 1+...+k, would be larger than ${n}, so no longer run can fit. The count of ${count} valid lengths is the answer.`, message: `${n} can be written as a sum of consecutive positive integers in ${count} way(s).`, pythonLine: 9 })
  return { input: n, hits, result: count, frames }
}
export const code = `function countConsecutiveRuns(n)
  set count to 0
  for each length k = 1, 2, ... while k(k+1)/2 is at most n
    set rest to n minus k(k-1)/2
    if rest divides evenly by k then
      increment count and record the run starting at rest / k
    otherwise
      skip this length k
  return count`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def consecutive_numbers_sum(n):
    count = 0
    k = 1
    while k * (k + 1) // 2 <= n:
        rest = n - k * (k - 1) // 2
        if rest % k == 0:
            count += 1
        k += 1
    return count
`
