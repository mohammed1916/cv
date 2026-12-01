export function parseInput(text) {
  const data = JSON.parse(text)
  const { m, n, k } = data ?? {}
  if (![m, n].every(v => Number.isInteger(v) && v >= 1 && v <= 3000)) throw new Error('m and n must be integers from 1 to 3,000.')
  if (!Number.isInteger(k) || k < 1 || k > m * n) throw new Error('k must be an integer from 1 to m·n.')
  return { m, n, k }
}

// Binary search on the answer: count how many products are ≤ mid, row by row, and narrow toward k.
export function buildTrace({ m, n, k }) {
  let lo = 1, hi = m * n
  const frames = [{ phase: 'start', pythonLine: 2, lo, hi, mid: null, count: null, activeLine: L('set lo to 1'), why: `The answer is a value between 1 and ${m * n}, so we search that range instead of listing all ${m * n} products. Each probe counts the products at most the probe and keeps the half that contains the k-th value.`, message: `Search the value v in [1, ${m * n}] for which at least ${k} products are ≤ v.` }]
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    let count = 0
    for (let i = 1; i <= m; i++) count += Math.min(n, Math.floor(mid / i))
    const enough = count >= k
    frames.push({ phase: 'count', pythonLine: 6, lo, hi, mid, count, enough, activeLine: L('if count is at least k'),
      why: `For mid = ${mid}, row i holds min(${n}, ⌊${mid} ÷ i⌋) products, and the rows add up to ${count}. ${enough ? `That reaches k = ${k}, so the answer is mid or smaller and hi moves to ${mid}.` : `That is below k = ${k}, so the answer is above mid and lo moves to ${mid + 1}.`}`,
      compare: { left: { label: 'Products ≤ mid', value: count }, right: { label: 'k', value: k }, op: enough ? '>=' : '<', verdict: enough ? 'Enough products, so the answer is at most mid.' : 'Too few products, so the answer is above mid.' },
      message: `mid ${mid}: ${count} products ≤ ${mid}; ${enough ? 'at least k, so answer ≤ mid' : 'fewer than k, so answer > mid'}.` })
    if (enough) hi = mid
    else lo = mid + 1
  }
  frames.push({ phase: 'done', pythonLine: 10, lo, hi, mid: null, count: null, result: lo, activeLine: L('return lo'),
    why: `The loop stops here because lo has reached hi, both equal to ${lo}. The range is one value, and that value is the smallest with at least ${k} products at most it.`,
    compare: { left: { label: 'lo', value: lo }, right: { label: 'hi', value: hi }, op: '=', verdict: 'The range is a single value, so the search stops.' },
    message: `The ${k}-th smallest product is ${lo}.` })
  return { input: { m, n, k }, result: lo, frames }
}

export const code = `function findKthNumber(m, n, k):
  set lo to 1 and hi to m times n
  while lo is less than hi:
    set mid to the midpoint of lo and hi, rounded down
    set count to the sum over rows i = 1 to m of min(n, mid divided by i, rounded down)
    if count is at least k, set hi to mid
    otherwise set lo to mid + 1
  return lo`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_kth_number(m, n, k):
    lo, hi = 1, m * n
    while lo < hi:
        mid = (lo + hi) // 2
        count = sum(min(n, mid // i) for i in range(1, m + 1))
        if count >= k:
            hi = mid
        else:
            lo = mid + 1
    return lo
`
