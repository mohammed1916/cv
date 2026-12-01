// Binary search over pairs: in a valid array, a pair starts at an even index, so after rounding mid down to even,
// nums[mid] == nums[mid + 1] means the single element lies to the right; otherwise it lies at or to the left.
// Official constraints (verified against the local raw statement): 1 to 10^5 elements, values from 0 to 10^5,
// sorted, and every value appears exactly twice except one value that appears once.

// Visual limit only: the solver has no such limit.
export const VISUAL_LIMIT = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the search window to the whole array.' },
  { id: 'search', label: 'Pick mid', description: 'Take the middle index of the current window.' },
  { id: 'adjust', label: 'Align to pair', description: 'Pairs start at even indices, so an odd mid moves one step left.' },
  { id: 'go_right', label: 'Pair intact', description: 'The pair is intact, so the single element lies to the right of it.' },
  { id: 'go_left', label: 'Pair broken', description: 'The pair is broken, so the single element is at or to the left.' },
  { id: 'done', label: 'Complete', description: 'The window has one index, which holds the single element.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the numbers as a JSON array, such as [1,1,2,3,3].')
  }
  if (!Array.isArray(nums)) throw new Error('Input must be an array.')
  if (nums.length < 1) throw new Error('Official constraint: the array has at least one element.')
  if (nums.length > 100000) throw new Error('Official constraint: at most 100000 elements.')
  // The official range is 0 to 10^5, but the solver is correct for any integers, and the authored presets include
  // negative values, so only integer-ness is enforced here.
  for (const value of nums) {
    if (!Number.isInteger(value)) throw new Error('Each element must be an integer.')
  }
  for (let k = 1; k < nums.length; k++) {
    if (nums[k] < nums[k - 1]) throw new Error('Official constraint: the array must be sorted in non-decreasing order.')
  }
  const counts = new Map()
  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  const singles = [...counts.values()].filter(count => count === 1).length
  if (![...counts.values()].every(count => count === 1 || count === 2) || singles !== 1) {
    throw new Error('Official constraint: every value appears exactly twice except one value that appears once.')
  }
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: this page animates at most ${VISUAL_LIMIT} elements. The solver has no such limit.`)
  }
  return nums
}

export function buildTrace(nums) {
  const frames = []
  let lo = 0
  let hi = nums.length - 1
  const snap = fields => frames.push({ lo, hi, mid: null, pairMatched: null, answer: null, ...fields })

  snap({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until one index is left in the window, and that index holds the single element. The window starts over all ${nums.length} elements, from index ${lo} to ${hi}.`,
    message: `Window is indexes ${lo} to ${hi}.` })

  while (lo < hi) {
    let mid = Math.floor((lo + hi) / 2)
    snap({ phase: 'search', activeLine: 4, mid,
      why: `The middle of the window is floor((${lo} + ${hi}) / 2) = ${mid}. Looking at the middle halves the window at each step.`,
      message: `mid = ⌊(${lo} + ${hi}) / 2⌋ = ${mid}.` })

    if (mid % 2 === 1) {
      const odd = mid
      mid -= 1
      snap({ phase: 'adjust', activeLine: 5, mid,
        why: `mid = ${odd} is odd, so it is the second half of a pair. Step back to ${mid} so that ${mid} and ${mid + 1} form the pair we compare.`,
        message: `mid is odd, so step to ${mid} to start on a pair.` })
    } else {
      snap({ phase: 'adjust', activeLine: 5, mid,
        why: `mid = ${mid} is even, so it already starts a pair with index ${mid + 1}. No step is needed.`,
        message: `mid is even, so it already starts a pair.` })
    }

    if (nums[mid] === nums[mid + 1]) {
      lo = mid + 2
      snap({ phase: 'go_right', activeLine: 6, mid, pairMatched: true,
        why: `The pair at ${mid} is intact: nums[${mid}] and nums[${mid + 1}] are both ${nums[mid]}. The single element must come after this pair, so lo moves to ${lo}.`,
        compare: { left: { label: `nums[${mid}]`, value: nums[mid] }, right: { label: `nums[${mid + 1}]`, value: nums[mid + 1] }, op: '=', verdict: 'Equal, so the pair is intact and the search goes right.' },
        message: `nums[${mid}] = nums[${mid + 1}] = ${nums[mid]}: the pair is intact, so lo = ${lo}.` })
    } else {
      hi = mid
      snap({ phase: 'go_left', activeLine: 7, mid, pairMatched: false,
        why: `The pair at ${mid} is broken: nums[${mid}] = ${nums[mid]} and nums[${mid + 1}] = ${nums[mid + 1]} differ. The single element is at or before ${mid}, so hi moves to ${hi}.`,
        compare: { left: { label: `nums[${mid}]`, value: nums[mid] }, right: { label: `nums[${mid + 1}]`, value: nums[mid + 1] }, op: '≠', verdict: 'Different, so the pair is broken and the search goes left.' },
        message: `nums[${mid}] = ${nums[mid]} differs from nums[${mid + 1}] = ${nums[mid + 1]}: hi = ${hi}.` })
    }
  }

  snap({ phase: 'done', activeLine: 3,
    why: `The loop stops here because lo = ${lo} and hi = ${hi} are equal, so the condition lo < hi is false. The window holds one index.`,
    message: `Loop stops: lo equals hi at ${lo}.` })

  snap({ phase: 'done', activeLine: 8, answer: nums[lo],
    why: `The answer is nums[${lo}] = ${nums[lo]}. It is the one value without a partner, because every other value sits in an intact pair.`,
    message: `Window is one index, so the single element is ${nums[lo]}.` })
  return { input: nums, result: nums[lo], frames }
}

export const code = [
  'FUNCTION singleNonDuplicate(nums)',
  '  lo ← 0; hi ← length(nums) − 1',
  '  WHILE lo < hi',
  '    mid ← floor((lo + hi) / 2)',
  '    IF mid is odd THEN mid ← mid − 1',
  '    IF nums[mid] = nums[mid + 1] THEN lo ← mid + 2',
  '    ELSE hi ← mid',
  '  RETURN nums[lo]',
]

export const python = `def singleNonDuplicate(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if mid % 2 == 1:
            mid -= 1
        if nums[mid] == nums[mid + 1]:
            lo = mid + 2
        else:
            hi = mid
    return nums[lo]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 10, 8: 11 }
