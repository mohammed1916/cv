// Sort the numbers, then pair neighbours. In each sorted pair the first value is the smaller one,
// so the best total is the sum of the values at even sorted positions.
export const phases = [
  { id: 'sort', label: 'Sort', description: 'Sort the numbers ascending so that neighbours are the closest possible pairs.' },
  { id: 'iterate', label: 'Next pair', description: 'Step through the sorted list two positions at a time.' },
  { id: 'sum_pair', label: 'Add minimum', description: 'The first value of each sorted pair is its minimum; add it to the total.' },
  { id: 'done', label: 'Complete', description: 'Return the total of the pair minimums.' },
]

// Official constraints (checked against the local reference): nums has 2n numbers with 1 <= n <= 10000,
// and each value is in [-10000, 10000].
const VALUE_LIMIT = 10000
const LENGTH_LIMIT = 20000
// Visual limit: every frame copies the array, so the step view shows at most 100 numbers.
export const VISUAL_ARRAY_LIMIT = 100

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers, such as [1,4,3,2].')
  }
  if (!Array.isArray(nums)) throw new Error('Input must be an array.')
  if (nums.length < 2 || nums.length > LENGTH_LIMIT) throw new Error(`The array must have between 2 and ${LENGTH_LIMIT} numbers.`)
  if (nums.length % 2 !== 0) throw new Error('The array length must be even (2n numbers).')
  if (!nums.every(value => Number.isInteger(value) && Math.abs(value) <= VALUE_LIMIT)) {
    throw new Error(`Every value must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  if (nums.length > VISUAL_ARRAY_LIMIT) throw new Error(`Visual limit: the step view shows at most ${VISUAL_ARRAY_LIMIT} numbers.`)
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const original = [...nums]
  let sorted = null
  let total = 0
  const chosen = []  // sorted positions whose value was added to the total
  const snap = fields => frames.push({
    ...fields,
    original: [...original],
    sorted: sorted === null ? null : [...sorted],
    total,
    chosen: [...chosen],
  })

  snap({ phase: 'sort', activeLine: 2, index: -1, pair: null,
    why: `We have ${original.length} numbers in arbitrary order. Pairing needs neighbours that are close in value, so the first step is to sort them.`,
    message: `Start with ${original.length} numbers, unsorted.` })
  sorted = [...nums].sort((a, b) => a - b)
  snap({ phase: 'sort', activeLine: 2, index: -1, pair: null,
    why: `After sorting, the numbers run from smallest to largest. Two neighbours at positions 0 and 1 are the closest pair available, so their loss in the total is smallest.`,
    message: `Sorted ascending: [${sorted.join(', ')}].` })

  snap({ phase: 'iterate', activeLine: 3, index: -1, pair: null,
    why: 'The total starts at 0. The loop will add one smaller value from each pair, so no pair has been counted yet.',
    message: 'Start total at 0.' })
  for (let i = 0; i < sorted.length; i += 2) {
    const pair = [sorted[i], sorted[i + 1]]
    snap({ phase: 'iterate', activeLine: 4, index: i, pair,
      why: `We take the pair at positions ${i} and ${i + 1}, which are (${pair[0]}, ${pair[1]}). Stepping by two means each number belongs to exactly one pair.`,
      message: `Pair at positions ${i} and ${i + 1}: (${pair[0]}, ${pair[1]}).` })
    total += sorted[i]
    chosen.push(i)
    snap({ phase: 'sum_pair', activeLine: 5, index: i, pair,
      why: `In a sorted pair the first value is the smaller one, so ${pair[0]} is the minimum that is counted. The total becomes ${total}.`,
      message: `The minimum of (${pair[0]}, ${pair[1]}) is ${pair[0]}; total becomes ${total}.` })
  }

  snap({ phase: 'done', activeLine: 6, index: -1, pair: null, result: total,
    why: `No pairs are left, so the loop stops. The total of ${total} is the largest possible sum of pair minimums.`,
    message: `Done: maximum sum of pair minimums = ${total}.` })
  return { input: nums, result: total, frames }
}

export const code = [
  'FUNCTION arrayPairSum(nums)',
  '  sort nums ascending',
  '  total ← 0',
  '  FOR i ← 0 TO length − 1 STEP 2',
  '    total ← total + nums[i]',
  '  RETURN total',
]

export const python = `def array_pair_sum(nums):
    nums = sorted(nums)
    total = 0
    for i in range(0, len(nums), 2):
        total += nums[i]
    return total`

// Pseudocode and Python have the same six-line shape.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
