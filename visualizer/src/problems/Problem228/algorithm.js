// One left-to-right pass: a run starts at a value and extends while the next value is exactly one larger.

export const phases = [
  { id: 'init', label: 'Start', description: 'No ranges yet. The scan begins at the first index.' },
  { id: 'start', label: 'Start a run', description: 'The value at this index starts a new run.' },
  { id: 'extend', label: 'Extend the run', description: 'The next value is exactly one larger, so it joins the run.' },
  { id: 'close', label: 'Close the run', description: 'The next value is not consecutive, so the run ends here and is written out.' },
  { id: 'done', label: 'Complete', description: 'Every run has been written out in order.' },
]

const LOWER = -(2 ** 31)
const UPPER = 2 ** 31 - 1

// Official rules: 0 to 20 values, each in the 32-bit range, all unique, sorted in ascending order.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the values as a JSON array, for example [0, 1, 2, 4, 6, 7].')
  }
  if (!Array.isArray(nums)) throw new Error('The input must be a JSON array of integers.')
  if (nums.length > 20) throw new Error('At most 20 values are allowed.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < LOWER || value > UPPER) throw new Error(`Value ${index + 1} must be a 32-bit integer.`)
    if (index > 0 && value <= nums[index - 1]) throw new Error('Values must be unique and in strictly ascending order.')
  })
  return nums
}

function format(start, end) {
  return start === end ? String(start) : `${start}->${end}`
}

export function buildTrace(nums) {
  const frames = []
  const ranges = []
  let i = 0
  let start = null
  let end = null
  const snap = (phase, activeLine, message, index) => frames.push({
    phase, activeLine, message, i: index, start, end, ranges: [...ranges],
  })

  snap('init', 2, nums.length === 0 ? 'No values: the answer is an empty list.' : 'Start with no ranges and the first index.', 0)
  while (i < nums.length) {
    start = nums[i]
    end = start
    snap('start', 5, `${start} starts a new run.`, i)
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) {
      i++
      end = nums[i]
      snap('extend', 7, `${end} is ${end - 1} + 1, so the run now reaches ${end}.`, i)
    }
    end = nums[i]
    const text = format(start, end)
    ranges.push(text)
    snap('close', 9, `The next value is not consecutive: write the range "${text}".`, i)
    i++
  }
  start = null
  end = null
  snap('done', 11, `Done: ${ranges.length} range${ranges.length === 1 ? '' : 's'}.`, nums.length)
  return { input: nums, result: [...ranges], frames }
}

export const code = [
  'FUNCTION summaryRanges(nums)',
  '  ranges ← empty list',
  '  i ← 0',
  '  WHILE i < length(nums) DO',
  '    start ← nums[i]',
  '    WHILE i + 1 < length(nums) AND nums[i + 1] = nums[i] + 1 DO',
  '      i ← i + 1',
  '    end ← nums[i]',
  '    APPEND start if end = start, otherwise "start->end", TO ranges',
  '    i ← i + 1',
  '  RETURN ranges',
]

export const python = `def summary_ranges(nums):
    ranges = []
    i = 0
    while i < len(nums):
        start = nums[i]
        while i + 1 < len(nums) and nums[i + 1] == nums[i] + 1:
            i += 1
        end = nums[i]
        ranges.append(str(start) if start == end else f"{start}->{end}")
        i += 1
    return ranges`

// Pseudocode line -> Python line (the two listings are numbered alike).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
