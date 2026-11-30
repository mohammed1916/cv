// Greedy scan keeping the two smallest candidates seen so far. `first` is the smallest value seen, and `second` is the
// smallest value that has some smaller value before it. Any later value greater than `second` completes a strict
// triple: first < second < x.

export const phases = [
  { id: 'init', label: 'Start', description: 'first = +∞ and second = +∞. Neither candidate is set.' },
  { id: 'loop', label: 'Examine value', description: 'Read the next value x and compare it with first and second.' },
  { id: 'update', label: 'Update candidate', description: 'x becomes the new first (if it is the smallest so far) or the new second (if it has a smaller value before it).' },
  { id: 'done', label: 'Complete', description: 'Return True when x exceeds second; return False when the scan ends first.' },
]

// Official constraints (checked against the local statement copy): 1 <= nums.length <= 5 * 10^5 and each value is a
// 32-bit signed integer. Equal values never form an increase, so the comparisons below are strict on purpose.
const MAX_LENGTH = 500000
const MIN_VALUE = -(2 ** 31)
const MAX_VALUE = 2 ** 31 - 1

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(error.message)
  }
  const nums = Array.isArray(data) ? data : data && Array.isArray(data.nums) ? data.nums : null
  if (!nums) throw new Error('Input must be a JSON array of integers, e.g. [2,1,5,0,4,6].')
  if (nums.length < 1 || nums.length > MAX_LENGTH) throw new Error(`Use between 1 and ${MAX_LENGTH} numbers.`)
  if (!nums.every(value => Number.isInteger(value) && value >= MIN_VALUE && value <= MAX_VALUE)) {
    throw new Error('Every value must be an integer in the 32-bit signed range.')
  }
  return { nums: [...nums] }
}

export function buildTrace(input) {
  const { nums } = input
  const frames = []
  let first = Infinity
  let second = Infinity
  let firstIndex = -1
  let secondIndex = -1
  const push = fields => frames.push({
    first,
    second,
    firstIndex,
    secondIndex,
    index: -1,
    value: null,
    found: null,
    branch: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: 'We scan once and repeat for each value, keeping the two smallest candidates. We stop as soon as a value is above second, or when the array ends.', compare: null, message: 'Initialise first = ∞ and second = ∞. Neither candidate is set yet.' })
  for (let index = 0; index < nums.length; index++) {
    const value = nums[index]
    push({ phase: 'loop', activeLine: 3, index, value, branch: 'compare',
      why: `At position ${index}, x = ${value}. Only a value above second can finish an increase, so the first check is against second.`,
      compare: { left: { label: 'x', value }, right: { label: 'second', value: fmt(second) }, op: value > second ? '>' : '<=', verdict: value > second ? 'Above second, so a triplet exists.' : 'Not above second, so it can only lower a candidate.' },
      message: `i = ${index}: examine x = ${value}. Compare with first = ${fmt(first)} and second = ${fmt(second)}.` })
    if (value <= first) {
      first = value
      firstIndex = index
      push({ phase: 'update', activeLine: 4, index, value, branch: 'first',
        why: `${value} is no larger than first, so it becomes the smallest candidate. A smaller first makes a later second easier to reach.`,
        compare: { left: { label: 'x', value }, right: { label: 'first', value: first }, op: '=', verdict: 'first now equals x.' },
        message: `${value} ≤ first, so first = ${value} (a new smallest candidate).` })
    } else if (value <= second) {
      second = value
      secondIndex = index
      push({ phase: 'update', activeLine: 5, index, value, branch: 'second',
        why: `${value} is above first but no larger than second, so it lowers second. A later value above ${value} would complete an increase.`,
        compare: { left: { label: 'x', value }, right: { label: 'second', value: second }, op: '=', verdict: 'second now equals x, and a smaller value sits before it.' },
        message: `first < ${value} ≤ second, so second = ${value}. A smaller value comes before it.` })
    } else {
      push({ phase: 'done', activeLine: 6, index, value, found: true, branch: 'found',
        why: `The loop stops here because ${value} is above second (${fmt(second)}), and second already has a smaller value before it. That makes an increasing triplet.`,
        compare: { left: { label: 'x', value }, right: { label: 'second', value: second }, op: '>', verdict: 'Above second, so return True.' },
        message: `${value} > second (${fmt(second)}), so first < second < ${value} is an increasing triplet. Return True.` })
      return { input, result: true, frames }
    }
  }
  push({ phase: 'done', activeLine: 7, found: false, branch: 'notfound',
    why: 'The loop stops here because the array ended with no value above second. No increasing triplet exists.', compare: null,
    message: 'The scan ended with no value above second. No increasing triplet exists, so return False.' })
  return { input, result: false, frames }
}

function fmt(value) {
  return value === Infinity ? '∞' : String(value)
}

export const code = [
  'FUNCTION increasingTriplet(nums)',
  '  first ← +∞; second ← +∞',
  '  FOR EACH x IN nums',
  '    IF x ≤ first THEN first ← x',
  '    ELSE IF x ≤ second THEN second ← x',
  '    ELSE RETURN True',
  '  RETURN False',
]

export const python = `def increasing_triplet(nums):
    first = second = float("inf")
    for x in nums:
        if x <= first:
            first = x
        elif x <= second:
            second = x
        else:
            return True
    return False`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 9, 7: 10 }
