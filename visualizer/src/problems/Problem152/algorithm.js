// Track the largest and smallest product that ends at each index. A negative value
// swaps their roles, so both must be kept.
export const phases = [
  { id: 'start', label: 'Start', description: 'The first value is the only subarray so far, so the running maximum, minimum and answer all start there.' },
  { id: 'candidates', label: 'Compute candidates', description: 'Extend the largest and smallest products ending at the previous index by the current value.' },
  { id: 'update', label: 'Update max and min', description: 'Keep the largest and smallest candidates. A negative value makes the smallest one the new largest.' },
  { id: 'record', label: 'Record answer', description: 'The answer is the larger of the old best and the new running maximum.' },
  { id: 'done', label: 'Complete', description: 'Return the largest product over all contiguous subarrays.' },
]

// Official constraints: 1 <= length <= 2 * 10^4 and -10 <= value <= 10.
// Visual limit (not a solver limit): the scene draws up to 40 values.
const OFFICIAL_MAX_LENGTH = 20000
const VISUAL_LIMIT = 40

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of integers, for example [2,3,-2,4].')
  }
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('Enter a non-empty JSON array of integers.')
  if (nums.length > OFFICIAL_MAX_LENGTH) throw new Error('The array may have at most 20000 values.')
  if (!nums.every(v => Number.isInteger(v) && v >= -10 && v <= 10)) throw new Error('Every value must be an integer from -10 to 10.')
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene draws at most ${VISUAL_LIMIT} values.`)
  return nums.map(v => v + 0)
}

export const code = [
  'FUNCTION maxProduct(nums)',
  '  curMax ← curMin ← best ← nums[0]',
  '  FOR EACH num IN nums[1..]',
  '    candidates ← (num, curMax × num, curMin × num)',
  '    curMax ← max(candidates)',
  '    curMin ← min(candidates)',
  '    best ← max(best, curMax)',
  '  RETURN best',
]

export const python = `def max_product(nums):
    cur_max = cur_min = best = nums[0]
    for num in nums[1:]:
        candidates = (num, cur_max * num, cur_min * num)
        cur_max = max(candidates)
        cur_min = min(candidates)
        best = max(best, cur_max)
    return best`

// Pseudocode line -> Python line. The two listings have the same shape, so the map is direct.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }

export function buildTrace(nums) {
  let curMax = nums[0]
  let curMin = nums[0]
  let best = nums[0]
  const frames = []
  // Each frame's `why` is built from that frame's own values; compare is set only where two values are compared.
  const push = fields => frames.push({ why: '', compare: null, curMax, curMin, best, num: null, index: null, candidates: null, ...fields })

  push({ phase: 'start', activeLine: 2, index: 0, num: nums[0], why: `The first value ${nums[0]} is the only subarray so far, so the running max, running min and best all start at ${nums[0]}.`, message: `Start with ${nums[0]} as the running maximum, minimum and answer.` })
  for (let i = 1; i < nums.length; i++) {
    const num = nums[i]
    const candidates = [num, curMax * num, curMin * num]
    const candidateWhy = num < 0
      ? `${num} is negative, so the old max ${curMax} times ${num} gives ${curMax * num} and the old min ${curMin} times ${num} gives ${curMin * num}. The two roles swap.`
      : num === 0
        ? `${num} is zero, so every product through it is 0 and a fresh segment must start after it.`
        : `${num} is positive, so the old max ${curMax} and old min ${curMin} keep their order when multiplied by ${num}.`
    push({ phase: 'candidates', activeLine: 4, index: i, num, candidates, why: candidateWhy, message: `Value ${num}: candidates are ${candidates.join(', ')}.` })
    const nextMax = Math.max(...candidates) + 0
    const nextMin = Math.min(...candidates) + 0
    curMax = nextMax
    curMin = nextMin
    push({ phase: 'update', activeLine: 5, index: i, num, candidates, why: `The largest candidate ${curMax} becomes the new running max and the smallest ${curMin} becomes the new running min, so the next index starts from them.`, compare: { left: { label: 'running max', value: curMax }, right: { label: 'running min', value: curMin }, op: '>=', verdict: 'Max keeps the largest candidate and min keeps the smallest.' }, message: num < 0 ? `A negative value swaps the roles: max is now ${curMax}, min is now ${curMin}.` : `Max is now ${curMax} and min is now ${curMin}.` })
    const previousBest = best
    best = Math.max(best, curMax) + 0
    const bestWhy = curMax > previousBest
      ? `The running max ${curMax} beats the old best ${previousBest}, so best rises to ${best}.`
      : `The running max ${curMax} does not beat the old best ${previousBest}, so best stays at ${best}.`
    push({ phase: 'record', activeLine: 7, index: i, num, candidates, why: bestWhy, compare: { left: { label: 'best', value: best }, right: { label: 'running max', value: curMax }, op: '>=', verdict: 'Best now holds the larger of the old best and the running max.' }, message: `Best product so far: ${best}.` })
  }
  push({ phase: 'done', activeLine: 8, index: null, num: null, why: `The loop stops here because no values are left after index ${nums.length - 1}. The best recorded product, ${best}, is the answer.`, message: `Maximum product: ${best}.` })
  return { input: nums, result: best + 0, frames }
}
