// Count bit columns: each column contributes ones × zeros differing pairs.
export const phases = [
  { id: 'init', label: 'Start', description: 'Read the array length n. The running total starts at zero.' },
  { id: 'scan', label: 'Next bit column', description: 'Look at one bit position across every number. Thirty-two positions cover the 32-bit range.' },
  { id: 'count', label: 'Count ones and zeros', description: 'In this column, ones counts numbers with the bit set and zeros is the rest.' },
  { id: 'add', label: 'Add column pairs', description: 'Each one-zero pair differs at this bit, so add ones × zeros to the total.' },
  { id: 'done', label: 'Complete', description: 'Every column is counted. Return the total of differing pairs.' },
]

// Official constraints: 1 <= nums.length <= 10^4 and 0 <= nums[i] <= 10^9
// (local-reference/leetcode/raw/total-hamming-distance.json).
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of integers, for example [4,14,2].')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 10000) throw new Error('nums must have between 1 and 10^4 values.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < 0 || value > 1e9) throw new Error(`nums[${index}] must be an integer from 0 to 10^9.`)
  })
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  const frames = []
  let total = 0
  const push = fields => frames.push({ n, bit: null, column: null, ones: null, zeros: null, contribution: null, total, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'Two numbers differ at a bit only when one has a 1 there and the other has a 0. We count those pairs one bit column at a time, so the total is a sum over columns.', message: `n = ${n}. The total starts at 0.` })
  for (let bit = 0; bit < 32; bit++) {
    push({ phase: 'scan', activeLine: 4, bit, why: `The loop repeats for each bit position. Bit ${bit} is the next column, and every number contributes one entry to it.`, message: `Bit ${bit}: read this column for all ${n} numbers.` })
    const column = nums.map(value => (value >>> bit) & 1)
    const ones = column.reduce((sum, value) => sum + value, 0)
    const zeros = n - ones
    push({ phase: 'count', activeLine: 6, bit, column, ones, zeros, why: `In bit ${bit}, ${ones} numbers have a 1 and ${zeros} have a 0. Any 1 paired with a 0 differs at this bit.`, message: `Bit ${bit}: ${ones} ones and ${zeros} zeros.` })
    const contribution = ones * zeros
    total += contribution
    push({ phase: 'add', activeLine: 7, bit, column, ones, zeros, contribution, why: `Every 1 pairs with every 0, so this column adds ${ones} × ${zeros} = ${contribution} differing pairs to the running total.`, message: `${ones} × ${zeros} = ${contribution} differing pairs. Total is ${total}.` })
  }
  push({ phase: 'done', activeLine: 8, bit: null, total, why: 'The loop stops here because all 32 bit columns have been counted, so no differing pair is missed. The total is the answer.', message: `Done. Total Hamming distance is ${total}.` })
  return { input: nums, result: total, frames }
}

export const code = [
  'FUNCTION totalHammingDistance(nums)',
  '  n ← length(nums)',
  '  total ← 0',
  '  FOR bit FROM 0 TO 31 DO',
  '    ones ← count of nums whose bit is 1',
  '    zeros ← n − ones',
  '    total ← total + ones × zeros',
  '  RETURN total',
]

export const python = `def total_hamming_distance(nums):
    n = len(nums)
    total = 0
    for bit in range(32):
        ones = sum((num >> bit) & 1 for num in nums)
        zeros = n - ones
        total += ones * zeros
    return total`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
