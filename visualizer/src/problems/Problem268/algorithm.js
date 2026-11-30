// Missing Number: the values 0..n should sum to n(n+1)/2. Subtracting the actual sum leaves the gap.
// This keeps the Gauss-sum approach of the original visualizer. (meta.js describes an XOR approach;
// the solver here does not use XOR, and that difference is noted in the migration report.)
export const phases = [
  { id: 'init', label: 'Count', description: 'Read n, the number of values given.' },
  { id: 'expected', label: 'Expected sum', description: 'The full range 0..n sums to n(n+1)/2.' },
  { id: 'accumulate', label: 'Add values', description: 'Add each given value to the running total.' },
  { id: 'done', label: 'Missing number', description: 'The expected sum minus the actual sum is the missing value.' },
]

// Input: a JSON array of distinct integers from 0 to n, where n is the array length.
// Those range limits are the official constraints as understood here (unverified against the statement).
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim() || '[]')
  } catch {
    throw new Error('Enter the numbers as a JSON array, for example [3,0,1].')
  }
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('Every entry must be an integer.')
  const n = nums.length
  if (nums.some(value => value < 0 || value > n)) throw new Error(`Every value must be between 0 and ${n}.`)
  if (new Set(nums).size !== n) throw new Error('Values must be distinct.')
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  const snap = fields => ({ index: -1, total: 0, expected: null, result: null, ...fields })

  frames.push(snap({ phase: 'init', activeLine: 2, why: `We add each given value to a running total and repeat that step until every value has been added. Then the gap between the full range and that total is the missing number. Here n is the count of values, ${n}.`, message: `n = length = ${n}.` }))
  const expected = (n * (n + 1)) / 2
  frames.push(snap({ phase: 'expected', activeLine: 3, expected, why: `The values 0 to ${n} are ${n + 1} numbers, and their sum is n(n+1)/2 = ${n}×${n + 1}/2 = ${expected}. That is the total we would see if nothing were missing.`, message: `expected = ${n}×${n + 1}/2 = ${expected}.` }))

  let total = 0
  nums.forEach((value, index) => {
    total += value
    frames.push(snap({ phase: 'accumulate', activeLine: 6, index, total, expected, why: `This step adds the value ${value} at position ${index} to the running total, which becomes ${total}. The loop repeats for the next value until none are left.`, message: `Add nums[${index}] = ${value}; total is ${total}.` }))
  })

  const result = expected - total
  frames.push(snap({ phase: 'done', activeLine: 7, index: n - 1, total, expected, result, why: `The loop stops here because every given value has been added, so the total is final at ${total}. The full range sums to ${expected}, so the missing number is ${expected} − ${total} = ${result}.`, message: `${expected} − ${total} = ${result}: the missing number is ${result}.` }))
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION missingNumber(nums)',
  '  n ← length(nums)',
  '  expected ← n × (n + 1) DIV 2',
  '  total ← 0',
  '  FOR EACH value IN nums',
  '    total ← total + value',
  '  RETURN expected − total',
]

export const python = `def missing_number(nums):
    n = len(nums)
    expected = n * (n + 1) // 2
    total = 0
    for value in nums:
        total += value
    return expected - total`

// Pseudocode and Python share line numbering in this module.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
