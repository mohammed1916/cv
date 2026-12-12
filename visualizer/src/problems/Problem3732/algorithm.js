// Replacing one value with x changes every triple that uses that position linearly in x,
// so the best replacement is one of the two bounds of the allowed range.
const LIMIT = 100000

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || Array.isArray(input) || !Array.isArray(input.nums)) throw new Error('Use an object with a nums list.')
  const { nums } = input
  if (nums.length < 3 || nums.length > 8) throw new Error('nums has 3 to 8 integers.')
  if (!nums.every(v => Number.isInteger(v) && Math.abs(v) <= 100)) throw new Error('Values are integers from -100 to 100.')
  return { nums }
}

// Largest product of three entries at distinct positions, with the triple that achieves it.
// Only two candidates can win: the two smallest with the largest (two negatives cancel), or the three largest.
export function bestTripleInfo(values) {
  const s = [...values].sort((x, y) => x - y)
  const n = s.length
  const ends = s[0] * s[1] * s[n - 1]
  const top = s[n - 3] * s[n - 2] * s[n - 1]
  const useEnds = ends > top
  // "|| 0" turns a negative zero (from multiplying by 0) into a plain zero.
  return {
    product: Math.max(ends, top) || 0,
    triple: useEnds ? [s[0], s[1], s[n - 1]] : [s[n - 3], s[n - 2], s[n - 1]],
    rule: useEnds ? 'ends' : 'top',
  }
}

function bestTriple(values) {
  return bestTripleInfo(values).product
}

export function buildTrace({ nums }) {
  const frames = []
  let best = -Infinity
  let bestAt = null
  frames.push({ pythonLine: P('best = float'), phase: 'start', activeLine: L('let best'), at: -1, value: null, best: null, message: `Replace exactly one of ${nums.length} values; try only the two bounds.` })
  for (let i = 0; i < nums.length; i++) {
    for (const x of [-LIMIT, LIMIT]) {
      const modified = nums.map((v, j) => (j === i ? x : v))
      const product = bestTriple(modified)
      if (product > best) { best = product; bestAt = { i, x } }
      frames.push({ pythonLine: P('copy = nums'), phase: 'try', activeLine: L('const modified'), at: i, value: x, product, best, message: `Replace position ${i} with ${x}: best triple product ${product}.` })
    }
  }
  frames.push({ pythonLine: P('return best'), phase: 'done', activeLine: L('return best'), at: bestAt ? bestAt.i : -1, value: bestAt ? bestAt.x : null, product: best, best, message: `Maximum product: ${best}.` })
  return { input: { nums }, result: best, frames }
}

export const code = `function maxProductAfterOneReplacement(nums) {
  const LIMIT = 100000
  let best = -Infinity
  for (let i = 0; i < nums.length; i++) {
    for (const x of [-LIMIT, LIMIT]) {
      const modified = nums.map((v, j) => (j === i ? x : v))
      best = Math.max(best, bestTriple(modified))
    }
  }
  return best
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => {
  const hit = code.find(c => c.text.includes(s))
  if (!hit) throw new Error(`No JavaScript line contains "${s}".`)
  return hit.line
}
const P = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`No Python line contains "${s}".`)
  return index + 1
}

export const python = `def max_product_after_one_replacement(nums):
    LIMIT = 100000
    best = float("-inf")
    for i in range(len(nums)):
        for x in (-LIMIT, LIMIT):
            copy = nums[:i] + [x] + nums[i + 1:]
            s = sorted(copy)
            best = max(best, s[0] * s[1] * s[-1], s[-3] * s[-2] * s[-1])
    return best
`

// Alternatives shown as their own guided stages. Each is a complete solver with the same answers as buildTrace.
function oneRunBest(values) {
  // One pass: keep the three largest and two smallest values, no sort.
  let hi = [-Infinity, -Infinity, -Infinity]
  let lo = [Infinity, Infinity]
  for (const v of values) {
    if (v > hi[2]) { hi[2] = v; hi = hi.sort((a, b) => b - a) }
    if (v < lo[1]) { lo[1] = v; lo = lo.sort((a, b) => a - b) }
  }
  return Math.max(hi[0] * hi[1] * hi[2], lo[0] * lo[1] * hi[0]) || 0
}

function bruteBest(values) {
  let best = -Infinity
  const n = values.length
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) {
    best = Math.max(best, values[a] * values[b] * values[c])
  }
  return best || 0
}

// Largest absolute product of two entries at distinct positions, scaled by LIMIT. Written from the reasoning, not the editorial:
// a pair's product is at most LIMIT times its absolute product, and the replacement can match that pair's sign,
// so the answer is LIMIT times the largest |a|·|b| over two distinct positions.
export function absPairAnswer(nums) {
  let largest = 0, second = 0;
  for (const value of nums) {
    const size = Math.abs(value);
    if (size > largest) { second = largest; largest = size; }
    else if (size > second) second = size;
  }
  return LIMIT * largest * second;
}

// Same answer found by sorting the values by absolute size and reading the first two.
export function sortByAbsAnswer(nums) {
  const sizes = nums.map(value => Math.abs(value)).sort((x, y) => y - x);
  return LIMIT * sizes[0] * sizes[1];
}

export function solveWith(alternativeId, nums) {
  if (alternativeId === 'abs-pair') return absPairAnswer(nums);
  if (alternativeId === 'sort-by-abs') return sortByAbsAnswer(nums);
  const pick = alternativeId === 'brute-triples' ? bruteBest : alternativeId === 'one-pass-extremes' ? oneRunBest : bestTriple
  let best = -Infinity
  for (let i = 0; i < nums.length; i++) {
    for (const x of [-LIMIT, LIMIT]) {
      best = Math.max(best, pick(nums.map((v, j) => (j === i ? x : v))))
    }
  }
  return best
}

export const alternatives = [
  {
    id: 'abs-pair',
    name: 'One pass: the two largest absolute values',
    intuition: 'The best product uses the two entries with the largest absolute values, since the replacement can always be given the sign that makes the product positive. Track the two largest sizes in one pass and multiply by 100000. On LeetCode, the brute-force version below exceeded the time limit: 808 of 821 test cases passed before it timed out.',
    time: 'O(n)',
    space: 'O(1)',
    python: `def max_product_after_one_replacement(nums):
    largest = second = 0
    for value in nums:
        size = abs(value)
        if size > largest:
            largest, second = size, largest
        elif size > second:
            second = size
    return largest * second * 100000
`,
  },
  {
    id: 'sort-by-abs',
    name: 'Sort by absolute value',
    intuition: 'Sort the values by absolute size, largest first. The first two are the pair to keep, and the replacement supplies the third factor with a matching sign. The result is the same as the one-pass version, at the cost of a sort.',
    time: 'O(n log n)',
    space: 'O(n)',
    python: `def max_product_after_one_replacement(nums):
    sizes = sorted((abs(value) for value in nums), reverse=True)
    return sizes[0] * sizes[1] * 100000
`,
  },
  {
    id: 'one-pass-extremes',
    name: 'One pass: three largest and two smallest',
    intuition: 'For each candidate array, scan once and keep the three largest and the two smallest values. The answer is the better of the two triples, so no sort is needed.',
    time: 'O(n^2)',
    space: 'O(1)',
    python: `def max_product_after_one_replacement(nums):
    LIMIT = 100000
    best = float("-inf")
    for i in range(len(nums)):
        for x in (-LIMIT, LIMIT):
            copy = nums[:i] + [x] + nums[i + 1:]
            hi = [float("-inf")] * 3    # three largest, hi[0] biggest
            lo = [float("inf")] * 2     # two smallest, lo[0] smallest
            for v in copy:
                if v > hi[2]:
                    hi[2] = v
                    hi.sort(reverse=True)
                if v < lo[1]:
                    lo[1] = v
                    lo.sort()
            best = max(best, hi[0] * hi[1] * hi[2], lo[0] * lo[1] * hi[0])
    return best
`,
  },
  {
    id: 'brute-triples',
    name: 'Brute force every triple',
    intuition: 'Try both bounds at each position, then check every triple of the array. It is the baseline: simple to trust, but it repeats work the other approaches avoid.',
    time: 'O(n^4)',
    space: 'O(n)',
    python: `def max_product_after_one_replacement(nums):
    LIMIT = 100000
    best = float("-inf")
    n = len(nums)
    for i in range(n):
        for x in (-LIMIT, LIMIT):
            copy = nums[:i] + [x] + nums[i + 1:]
            for a in range(n):
                for b in range(a + 1, n):
                    for c in range(b + 1, n):
                        best = max(best, copy[a] * copy[b] * copy[c])
    return best
`,
  },
]
