export function zeros(x) { let z = 0; while (x) { x = Math.floor(x / 5); z += x } return z }
export function parseInput(text) {
  const k = JSON.parse(text)
  if (!Number.isInteger(k) || k < 0 || k > 1000000000) throw new Error('Enter a JSON integer k with 0 <= k <= 1,000,000,000.')
  return k
}
export function buildTrace(k) {
  let lo = 0, hi = 5 * (k + 1)
  const frames = [{ phase: 'start', activeLine: 2, pythonLine: 8, lo, hi, mid: -1, z: -1, terms: [], compare: null,
    why: `We binary search for the smallest x whose zero count reaches k, and repeat, halving the range, until lo meets hi. The first range is [0, ${hi}], so the search starts with lo = ${lo} and hi = ${hi}.`, message: `zeros(x) never decreases, and zeros(5(k+1)) is at least k+1. So the smallest x with zeros(x) >= k lies in [0, ${hi}].` }]
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    const terms = []
    for (let p = Math.floor(mid / 5); p > 0; p = Math.floor(p / 5)) terms.push(p)
    const z = zeros(mid)
    const cmp = { left: { label: `zeros(${mid})`, value: z }, right: { label: 'Target k', value: k }, op: z >= k ? '>=' : '<' }
    frames.push({ phase: 'probe', activeLine: 5, pythonLine: 11, lo, hi, mid, z, terms, compare: { ...cmp, verdict: z >= k ? 'Enough zeros, so mid is a candidate.' : 'Too few zeros, so the answer is above mid.' },
      why: `mid is ${mid}, the middle of [${lo}, ${hi}]. Its zeros come from dividing by 5 repeatedly: ${terms.join(' + ') || '0'} = ${z}. The loop compares this with k = ${k} to choose which half to keep.`, message: `mid = ${mid}: trailing zeros of ${mid}! = ${terms.join(' + ') || '0'} = ${z}.` })
    if (z >= k) {
      hi = mid
      frames.push({ phase: 'shrink', activeLine: 6, pythonLine: 12, lo, hi, mid, z, terms, compare: null,
        why: `${mid} already has ${z} zeros, which is at least k = ${k}. Any answer above ${mid} is not needed, so hi moves down to ${mid} and the loop repeats.`, message: `${z} >= ${k}: ${mid} is a candidate, so keep it and search lower (hi = ${mid}).` })
    } else {
      lo = mid + 1
      frames.push({ phase: 'raise', activeLine: 7, pythonLine: 14, lo, hi, mid, z, terms, compare: null,
        why: `${mid} has only ${z} zeros, below k = ${k}. Every x up to ${mid} is too small, so lo moves up to ${lo} and the loop repeats.`, message: `${z} < ${k}: too few zeros, so the answer is above ${mid} (lo = ${lo}).` })
    }
  }
  const zl = zeros(lo)
  const result = zl === k ? 5 : 0
  frames.push({ phase: 'done', activeLine: 9, pythonLine: 15, lo, hi, mid: lo, z: zl, terms: [], compare: { left: { label: `zeros(${lo})`, value: zl }, right: { label: 'Target k', value: k }, op: zl === k ? '==' : '!=', verdict: zl === k ? 'Equal, so five x values match.' : 'Skipped over k, so none match.' },
    why: `The loop stopped with lo = hi = ${lo}, the smallest x with at least k zeros. The last check is whether zeros(${lo}) equals k exactly, which decides between 5 and 0. The loop stops here.`, message: zl === k ? `zeros(${lo}) = ${k} exactly. zeros jumps only at multiples of 5, so x = ${lo}..${lo + 4} all give k zeros: answer 5.` : `zeros(${lo}) = ${zl}, which skips over ${k}: no x gives exactly ${k} zeros, answer 0.` })
  return { input: k, result, frames }
}
export const code = `function preimageSizeFZF(k) {
  const zeros = x => {
    let z = 0
    while (x) {
      x = Math.floor(x / 5)
      z += x
    }
    return z
  }
  let lo = 0
  let hi = 5 * (k + 1)
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (zeros(mid) >= k) hi = mid
    else lo = mid + 1
  }
  return zeros(lo) === k ? 5 : 0
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def preimage_size_fzf(k):
    def zeros(x):
        z = 0
        while x:
            x //= 5
            z += x
        return z
    lo, hi = 0, 5 * (k + 1)
    while lo < hi:
        mid = (lo + hi) // 2
        if zeros(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    return 5 if zeros(lo) == k else 0
`
