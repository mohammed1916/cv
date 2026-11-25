// One move raises all but one element by 1, which is the same as lowering the left-out element by 1
// relative to the rest. Every element can be brought down to the smallest value, so the moves are
// the sum of each element's distance above that minimum.
export const phases = [
  { id: 'start', label: 'Start', description: 'Read the array as given.' },
  { id: 'found_min', label: 'Find target', description: 'The smallest value is the level every element must come down to.' },
  { id: 'calculating', label: 'Distance to target', description: 'Element i needs one relative move for each unit it sits above the target.' },
  { id: 'updated', label: 'Add to total', description: 'Add that distance to the running total of moves.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of moves.' },
]

// Visual limit, not an official constraint: at most 12 values keep every snapshot readable.
export const VISUAL_MAX_VALUES = 12

// Official constraints (checked against local reference): 1 <= nums.length <= 10^5 and
// -10^9 <= nums[i] <= 10^9.
export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (source === '') throw new Error('Enter at least one value.')
  const parts = source.split(',').map(part => part.trim())
  if (parts.some(part => !/^-?\d+$/.test(part))) {
    throw new Error('Write the values as comma-separated integers, for example 1,0,0,8,6.')
  }
  if (parts.length > VISUAL_MAX_VALUES) throw new Error(`The visual accepts at most ${VISUAL_MAX_VALUES} values.`)
  const nums = parts.map(Number)
  if (nums.some(value => Math.abs(value) > 1e9)) throw new Error('Each value must be between -10^9 and 10^9.')
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let target = null
  let moves = 0
  let current = null
  let diffs = nums.map(() => null)

  // Each frame is a full snapshot: copies of the array, the per-element distances and the total.
  const push = fields => frames.push({
    nums: [...nums],
    target,
    moves,
    current,
    diffs: [...diffs],
    ...fields,
  })

  push({ phase: 'start', activeLine: 1, message: `Array ${JSON.stringify(nums)}.` })

  target = Math.min(...nums)
  push({ phase: 'found_min', activeLine: 2, message: `Target = ${target}, the smallest value.` })

  for (let i = 0; i < nums.length; i++) {
    current = i
    const diff = nums[i] - target
    push({ phase: 'calculating', activeLine: 5, message: `nums[${i}] = ${nums[i]}: ${nums[i]} − ${target} = ${diff} moves.` })
    moves += diff
    diffs[i] = diff
    push({ phase: 'updated', activeLine: 5, message: `Running total: ${moves}.` })
  }

  current = null
  push({ phase: 'done', activeLine: 6, message: `Total moves: ${moves}.` })
  return { input: nums, result: moves, frames }
}

export const code = [
  'FUNCTION minMoves(nums)',
  '  target ← smallest value in nums',
  '  moves ← 0',
  '  FOR EACH num IN nums',
  '    moves ← moves + (num − target)',
  '  RETURN moves',
]

export const python = `def min_moves(nums):
    target = min(nums)
    moves = 0
    for num in nums:
        moves += num - target
    return moves`

// Pseudocode line -> Python line. The listings have the same six steps.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
