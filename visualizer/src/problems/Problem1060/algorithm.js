export const code = `function missingElement(nums, k) {
  const missingUpto = i => nums[i] - nums[0] - i
  let lo = 0
  let hi = nums.length
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    if (missingUpto(mid) >= k) hi = mid
    else lo = mid + 1
  }
  const prev = lo - 1
  return nums[prev] + k - missingUpto(prev)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def missing_element(nums, k):
    def missing_upto(i):
        return nums[i] - nums[0] - i

    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if missing_upto(mid) >= k:
            hi = mid
        else:
            lo = mid + 1
    prev = lo - 1
    return nums[prev] + k - missing_upto(prev)


if __name__ == "__main__":
    print(missing_element([4, 7, 9, 10], 1))
`

const PY_LINES = python.split('\n')
const L = text => {
  const index = code.findIndex(item => item.text.includes(text))
  if (index < 0) throw new Error(`Missing pseudocode line: ${text}`)
  return index + 1
}
const P = text => {
  const index = PY_LINES.findIndex(item => item.includes(text))
  if (index < 0) throw new Error(`Missing python line: ${text}`)
  return index + 1
}

const MAX_LENGTH = 10
const MAX_VALUE = 100
const MAX_K = 50

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with nums and k.')
  const { nums, k } = input
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > MAX_LENGTH) throw new Error(`Use 1 to ${MAX_LENGTH} numbers.`)
  if (!nums.every(v => Number.isInteger(v) && v >= 0 && v <= MAX_VALUE)) throw new Error(`Each number is an integer from 0 to ${MAX_VALUE}.`)
  if (nums.some((v, i) => i > 0 && v <= nums[i - 1])) throw new Error('nums is strictly increasing.')
  if (!Number.isInteger(k) || k < 1 || k > MAX_K) throw new Error(`k is an integer from 1 to ${MAX_K}.`)
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const missingUpto = i => nums[i] - nums[0] - i
  const probes = []
  let lo = 0
  let hi = nums.length
  const state = (extra = {}) => ({ nums, k, lo, hi, mid: -1, probes: probes.slice(), prev: -1, result: null, ...extra })
  const add = (phase, line, py, message, extra, why = '', compare = null) => frames.push({ phase, activeLine: L(line), pythonLine: P(py), message, why, compare, ...state(extra) })
  add('start', 'let lo = 0', 'lo, hi = 0, len(nums)', `Search the first index whose missing count reaches ${k}; ${nums.length} indices to consider.`, {},
    `We do this step and repeat it until the search window is empty. The window starts as all ${nums.length} indices, and the answer is the first index whose missing count reaches ${k}.`)
  while (lo < hi) {
    const mid = (lo + hi) >> 1
    const missing = missingUpto(mid)
    probes.push({ index: mid, missing })
    add('probe', 'const mid = (lo + hi)', 'mid = (lo + hi) // 2', `Probe index ${mid} (value ${nums[mid]}): ${missing} missing before it.`, { mid, missing },
      `Index ${mid} is the middle of the window [${lo}, ${hi}). Its missing count is ${nums[mid]} - ${nums[0]} - ${mid} = ${missing}, the gaps between nums[0] and this value. The count never decreases as the index grows, so it can be compared with k.`)
    if (missing >= k) {
      hi = mid
      add('left', 'if (missingUpto(mid) >= k) hi = mid', 'hi = mid', `${missing} >= ${k}: the answer is at or before index ${mid}.`, { mid, missing },
        `${missing} missing values reach k = ${k}, so the first index with k missing values is at mid or earlier. hi moves to ${mid}, and the right half is dropped.`,
        { left: { label: 'Missing before mid', value: missing }, right: { label: 'k', value: k }, op: '>=', verdict: 'Enough gaps, so the answer is at mid or to its left.' })
    } else {
      lo = mid + 1
      add('right', 'else lo = mid + 1', 'lo = mid + 1', `${missing} < ${k}: the answer is after index ${mid}.`, { mid, missing },
        `${missing} missing values are still short of k = ${k}, so index ${mid} is too early. lo moves to ${mid + 1}, and the left half is dropped.`,
        { left: { label: 'Missing before mid', value: missing }, right: { label: 'k', value: k }, op: '<', verdict: 'Too few gaps, so the answer is after mid.' })
    }
  }
  const prev = lo - 1
  const result = nums[prev] + k - missingUpto(prev)
  add('answer', 'const prev = lo - 1', 'prev = lo - 1', `Index ${prev} (value ${nums[prev]}) is the last index with fewer than ${k} missing numbers.`, { prev, lo, hi, mid: -1 },
    `The loop stops here because lo = ${lo} and hi = ${hi} have met, so no index is left to probe. The answer is one step before lo, at index ${prev}.`)
  add('done', 'return nums[prev] + k', 'return nums[prev] + k - missing_upto(prev)', `Value ${nums[prev]} + ${k} - ${missingUpto(prev)} = ${result}.`, { prev, lo, hi, mid: -1, result },
    `Backtrack to index ${prev}. The k-th missing number is ${nums[prev]} + ${k} - ${missingUpto(prev)}: start at that value and step up by the number still needed after the missing values before it.`)
  return { input: { nums, k }, result, frames }
}
