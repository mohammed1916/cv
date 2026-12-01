// Minimum moves to equal array elements II: move every value to a median, which minimises total distance.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the array. Each move changes one value by 1.' },
  { id: 'sorted', label: 'Sort', description: 'Sort the values so the middle value can be found by position.' },
  { id: 'median', label: 'Pick median', description: 'Take the value at index floor(n / 2) as the target.' },
  { id: 'init_moves', label: 'Start total', description: 'No distance has been added yet.' },
  { id: 'measure', label: 'Measure distance', description: 'Measure how far this value must move to reach the target.' },
  { id: 'add_move', label: 'Add distance', description: 'Add that distance to the running total of moves.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of moves.' },
]

// Visual limit (not an official constraint): the step-by-step trace shows up to this many values.
export const VISUAL_LIMIT = 24

// Official constraints, verified in local-reference/leetcode/raw/minimum-moves-to-equal-array-elements-ii.json:
// 1 <= n <= 10^5 and -10^9 <= nums[i] <= 10^9.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON integers, for example [3,7,2].')
  }
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 100000) throw new Error('The array needs between 1 and 100000 integers.')
  if (!nums.every(value => Number.isInteger(value) && Math.abs(value) <= 1e9)) throw new Error('Each value must be an integer between -10^9 and 10^9.')
  return nums
}

export function buildTrace(nums) {
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step trace shows up to ${VISUAL_LIMIT} values. The Python solution has no such limit.`)
  }
  const frames = []
  const sorted = [...nums].sort((a, b) => a - b)
  const medianIndex = Math.floor(sorted.length / 2)
  const median = sorted[medianIndex]
  let moves = 0
  const push = fields => frames.push({ values: [...sorted], medianIndex, median, index: null, diff: null, moves, ...fields })

  push({ phase: 'start', activeLine: 1, values: [...nums], why: `We do this step and repeat it until every value has been measured against the median. Each move changes one value by 1, so we count the distance for each of the ${nums.length} values.`, message: `Array of ${nums.length} values. Each move changes one value by 1.` })
  push({ phase: 'sorted', activeLine: 2, why: `Sorting puts the values in order, so the middle value can be found by its position. Sorted: ${sorted.join(', ')}.`, message: `Sorted: ${sorted.join(', ')}.` })
  push({ phase: 'median', activeLine: 3, why: `Moving every value to the median gives the smallest total distance. The median index is floor(${nums.length} / 2) = ${medianIndex}, which holds ${median}.`, message: `Median index ${medianIndex} holds ${median}. Move every value to ${median}.` })
  push({ phase: 'init_moves', activeLine: 4, why: 'The total starts at 0 because no distance has been added yet.', message: 'Start the total at 0.' })

  sorted.forEach((value, index) => {
    const diff = Math.abs(value - median)
    push({
      phase: 'measure', activeLine: 5, index, diff,
      why: `Value ${value} must travel |${value} - ${median}| = ${diff} steps to reach the median ${median}.`,
      compare: { left: { label: 'Value', value }, right: { label: 'Median', value: median }, op: value > median ? '>' : value < median ? '<' : '=', verdict: value === median ? 'Already equal to the median, so no move is needed.' : `Distance ${diff} is measured from the median.` },
      message: `Value ${value} is ${diff} away from ${median}.`,
    })
    moves += diff
    push({ phase: 'add_move', activeLine: 6, index, diff, moves, why: `The distance ${diff} is added to the running total, which is now ${moves}.`, message: `Add ${diff}: total moves ${moves}.` })
  })

  push({ phase: 'done', activeLine: 7, index: null, diff: null, moves, why: `The loop stops here because every sorted value has been measured against the median. The fewest moves is ${moves}.`, message: `Return ${moves}: the fewest moves.` })
  return { input: nums, result: moves, frames }
}

export const code = [
  'FUNCTION minMoves2(nums)',
  '  sort nums in ascending order',
  '  median ← nums[floor(length(nums) / 2)]',
  '  moves ← 0',
  '  FOR EACH num IN nums',
  '    moves ← moves + |num − median|',
  '  RETURN moves',
]

export const python = `def min_moves2(nums):
    nums = sorted(nums)
    median = nums[len(nums) // 2]
    moves = 0
    for num in nums:
        moves += abs(num - median)
    return moves`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
