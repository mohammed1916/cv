// Values are 1..n in an array of length n, so each value v can mark position v - 1.
// Marking is done by negating the entry there. A value that was already marked is a repeat.
// Afterwards, any position still positive was never named, so its number i + 1 is missing.

// Official constraints (checked against the local statement copy): n = length, 1 <= n <= 10^5, 1 <= nums[i] <= n.
const MAX_LENGTH = 100000

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with the array as given. Positions are 0 to n - 1; values are 1 to n.' },
  { id: 'scan', label: 'Read value', description: 'Read the next value v and compute the position it marks: v - 1.' },
  { id: 'mark', label: 'Mark', description: 'The position is still positive, so this value is seen for the first time. Negate it.' },
  { id: 'duplicate', label: 'Already marked', description: 'The position is already negative, so this value was seen before. Nothing changes.' },
  { id: 'collect', label: 'Collect', description: 'A position that is still positive was never named. Its number i + 1 is missing.' },
  { id: 'done', label: 'Complete', description: 'Return the missing numbers in increasing order.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, for example [4,3,2,7,8,2,3,1].')
  }
  if (!Array.isArray(nums)) throw new Error('The input must be a JSON array of integers.')
  if (nums.length < 1 || nums.length > MAX_LENGTH) throw new Error(`The array needs 1 to ${MAX_LENGTH} entries.`)
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < 1 || value > nums.length) {
      throw new Error(`Entry ${index} must be an integer from 1 to ${nums.length}.`)
    }
  })
  return nums
}

// The solver works on a copy, so the input shown to the learner is never changed.
export function buildTrace(nums) {
  const n = nums.length
  const work = [...nums]
  const frames = []
  const result = []
  const snap = fields => frames.push({ k: null, v: null, t: null, ...fields, cells: [...work], result: [...result] })

  snap({ why: `We do this step and repeat it until every value has marked its position. Here n = ${n}; values 1 to n map to positions 0 to n-1, and the work is on a copy so the input is not changed.`, phase: 'start', activeLine: 1, message: `n = ${n}. Each value v marks position v - 1.` })
  for (let k = 0; k < n; k++) {
    const v = Math.abs(work[k])
    const t = v - 1
    snap({ why: `Value ${v} is read at index k=${k}. It marks position ${t}, because the position is the value minus 1.`, phase: 'scan', k, v, t, activeLine: 3, message: `Value ${v} marks position ${t} (value ${v} → index ${t}).` })
    if (work[t] > 0) {
      work[t] = -work[t]
      snap({ why: `Position ${t} is still positive, so value ${v} has not been seen before. Negating the entry records that ${v} is present.`, phase: 'mark', k, v, t, activeLine: 4, message: `Position ${t} was positive, so mark it: ${work[t]}.` })
    } else {
      snap({ why: `Position ${t} is already negative, so value ${v} was marked earlier. This is a repeat, and nothing changes.`, compare: { left: { label: 'Entry at position', value: work[t] }, right: { label: 'Unmarked needs', value: 0 }, op: '<', verdict: 'Not positive, so the value was seen before.' }, phase: 'duplicate', k, v, t, activeLine: 4, message: `Position ${t} is already marked: value ${v} was seen before.` })
    }
  }
  for (let i = 0; i < n; i++) {
    const unmarked = work[i] > 0
    if (unmarked) result.push(i + 1)
    snap({ why: `${work[i] > 0 ? `Position ${i} is still positive, so value ${i + 1} never appeared in the array.` : `Position ${i} is negative, so value ${i + 1} was marked, which means it appeared.`}`, compare: { left: { label: 'Entry at position', value: work[i] }, right: { label: 'Unmarked needs', value: 0 }, op: work[i] > 0 ? '>' : '<=', verdict: work[i] > 0 ? `${i + 1} is missing.` : `${i + 1} is present.` }, phase: 'collect', k: i, v: i + 1, t: i, activeLine: 7,
      message: unmarked ? `Position ${i} still positive: ${i + 1} is missing.` : `Position ${i} is marked: ${i + 1} is present.` })
  }
  snap({ why: `The loop stops here because every position from 0 to ${n - 1} has been checked. The missing numbers are [${result.join(', ')}].`, phase: 'done', activeLine: 8, message: `Done. ${result.length} missing number(s).` })
  return { input: nums, result: [...result], frames }
}

export const code = [
  'FUNCTION findDisappearedNumbers(nums)',
  '  FOR EACH value v IN nums (in order)',
  '    index ← |v| - 1',
  '    IF nums[index] > 0 THEN nums[index] ← -nums[index]',
  '  result ← empty list',
  '  FOR i FROM 0 TO n - 1',
  '    IF nums[i] > 0 THEN ADD i + 1 TO result',
  '  RETURN result',
]

export const python = `def find_disappeared_numbers(nums):
    for v in nums:
        index = abs(v) - 1
        if nums[index] > 0:
            nums[index] = -nums[index]
    result = []
    for i in range(len(nums)):
        if nums[i] > 0:
            result.append(i + 1)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 10 }
