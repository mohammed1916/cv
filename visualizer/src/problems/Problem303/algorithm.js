// Immutable range sum: build prefix sums once, then answer each range in O(1).
// prefix[k] is the sum of the first k values, so nums[left..right] = prefix[right+1] - prefix[left].

// Visual limit for this view only: the solver itself is not limited.
export const MAX_VISUAL_VALUES = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'prefix[0] = 0 is the empty prefix, so no values are included yet.' },
  { id: 'build', label: 'Build', description: 'Append the running total: prefix[k+1] = prefix[k] + nums[k].' },
  { id: 'query', label: 'Query', description: 'Subtract the prefix before left from the prefix through right.' },
  { id: 'done', label: 'Complete', description: 'The range sum is returned.' },
]

// Official constraints: 1 <= nums.length <= 10^4, -10^5 <= nums[i] <= 10^5, 0 <= left <= right < nums.length.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "nums": [-2,0,3], "left": 0, "right": 2 }.')
  }
  const { nums, left, right } = parsed ?? {}
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 10000) throw new Error('Official constraint: nums has 1 to 10^4 entries.')
  if (!nums.every(value => Number.isInteger(value) && value >= -100000 && value <= 100000)) {
    throw new Error('Official constraint: each value is an integer from -10^5 to 10^5.')
  }
  if (!Number.isInteger(left) || !Number.isInteger(right) || left < 0 || right < left || right >= nums.length) {
    throw new Error('Official constraint: 0 <= left <= right < nums.length.')
  }
  if (nums.length > MAX_VISUAL_VALUES) throw new Error(`Visual limit: this view shows at most ${MAX_VISUAL_VALUES} values.`)
  return { nums: [...nums], left, right }
}

export function buildTrace({ nums, left, right }) {
  const frames = []
  const prefix = [0]
  const snap = fields => frames.push({ nums, left, right, prefix: [...prefix], index: null, result: null, ...fields })

  snap({ phase: 'init', activeLine: 3, why: `We do this step and repeat it until every value is in the prefix list. The list starts with prefix[0] = 0, the empty prefix, so no values are counted yet.`, message: 'prefix[0] = 0: no values are included yet.' })
  nums.forEach((value, index) => {
    prefix.push(prefix[index] + value)
    snap({ phase: 'build', activeLine: 5, index,
      why: `This is value ${index + 1} of ${nums.length}. nums[${index}] = ${value} is added to the running total prefix[${index}] = ${prefix[index]}, so the new total is ${prefix[index + 1]}.`,
      message: `prefix[${index + 1}] = prefix[${index}] + ${value} = ${prefix[index + 1]}.` })
  })

  const result = prefix[right + 1] - prefix[left]
  snap({ phase: 'query', activeLine: 7, result,
    why: `The build loop stops here because all ${nums.length} values are in the prefix list. The query needs the sum from index ${left} to ${right}, so we subtract the total before left from the total through right.`,
    message: `sumRange(${left}, ${right}) = prefix[${right + 1}] - prefix[${left}] = ${prefix[right + 1]} - ${prefix[left]} = ${result}.` })
  snap({ phase: 'done', activeLine: 7, result, why: `The subtraction gave ${result}, which is the sum of nums[${left}..${right}]. Nothing else is read, so this answer is returned directly.`, message: `Range sum nums[${left}..${right}] = ${result}.` })
  return { input: { nums, left, right }, result, frames }
}

export const code = [
  'class NumArray',
  '  FUNCTION init(nums)',
  '    prefix ← [0]',
  '    FOR EACH value IN nums',
  '      APPEND prefix[last] + value TO prefix',
  '  FUNCTION sumRange(left, right)',
  '    RETURN prefix[right + 1] - prefix[left]',
]

export const python = `class NumArray:
    def __init__(self, nums):
        self.prefix = [0]
        for value in nums:
            self.prefix.append(self.prefix[-1] + value)
    def sumRange(self, left, right):
        return self.prefix[right + 1] - self.prefix[left]`

// The Python layout matches the pseudocode line for line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
