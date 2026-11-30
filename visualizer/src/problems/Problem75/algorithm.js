// One-pass Dutch national flag partition. lo, mid and hi bound the regions:
// [0, lo) holds 0s, [lo, mid) holds 1s, [mid, hi] is unknown, (hi, n) holds 2s.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set lo = 0, mid = 0 and hi = n - 1. Everything starts in the unknown region.' },
  { id: 'check', label: 'Inspect', description: 'Read nums[mid] and decide which region it belongs to.' },
  { id: 'place_lo', label: 'Red swap', description: 'A 0 swaps with the boundary at lo, so lo and mid both advance.' },
  { id: 'skip', label: 'White', description: 'A 1 already sits between the red and unknown regions, so only mid advances.' },
  { id: 'place_hi', label: 'Blue swap', description: 'A 2 swaps with hi, so hi shrinks. mid stays put because the swapped-in value is not inspected yet.' },
  { id: 'done', label: 'Complete', description: 'mid has passed hi, so the array is partitioned into 0s, 1s and 2s.' },
]

// Official constraints: 1 <= n <= 300 and every value is 0, 1 or 2.
// The scene shows at most 24 values; that is a visual limit only.
export const MAX_VISUAL_VALUES = 24

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array such as [2,0,1].')
  }
  if (!Array.isArray(nums) || !nums.every(Number.isInteger)) throw new Error('Input must be a JSON array of integers.')
  if (nums.length < 1 || nums.length > 300) throw new Error('The problem allows 1 to 300 values.')
  if (!nums.every(value => value === 0 || value === 1 || value === 2)) throw new Error('Each value must be 0, 1 or 2.')
  if (nums.length > MAX_VISUAL_VALUES) throw new Error(`Visual limit: this scene shows at most ${MAX_VISUAL_VALUES} values.`)
  return nums
}

const NAMES = { 0: 'red (0)', 1: 'white (1)', 2: 'blue (2)' }

export function buildTrace(input) {
  const nums = [...input]
  const frames = []
  let lo = 0
  let mid = 0
  let hi = nums.length - 1
  const push = fields => frames.push({ compare: null, why: null, ...fields, nums: [...nums], lo, mid, hi })

  push({ phase: 'init', activeLine: 2, inspectIndex: null, swapA: null, swapB: null,
    why: `All ${nums.length} values start unknown, so lo and mid begin at 0 and hi begins at ${hi}.`,
    message: `Set lo = 0, mid = 0, hi = ${hi}. Everything is unknown.` })

  while (mid <= hi) {
    const current = nums[mid]
    push({ phase: 'check', activeLine: 4, inspectIndex: mid, swapA: null, swapB: null,
      why: `nums[${mid}] = ${current} decides its region, so it is compared with the middle value 1.`,
      compare: { left: { label: 'nums[mid]', value: current }, right: { label: 'Middle value', value: 1 }, op: current < 1 ? '<' : current === 1 ? '=' : '>', verdict: current === 0 ? 'Less than 1, so it is red.' : current === 1 ? 'Equal to 1, so it is white.' : 'Greater than 1, so it is blue.' },
      message: `Inspect nums[${mid}] = ${current}, which is ${NAMES[current]}.` })

    if (current === 0) {
      const a = lo
      const b = mid
      push({ phase: 'place_lo', activeLine: 5, inspectIndex: mid, swapA: a, swapB: b,
        why: `The 0 at nums[${mid}] belongs before every 1, so it is swapped with the red boundary at index ${lo}.`,
        message: `A 0 joins the red region. Swap nums[${a}] and nums[${b}].` })
      ;[nums[lo], nums[mid]] = [nums[mid], nums[lo]]
      lo += 1
      mid += 1
      push({ phase: 'place_lo', activeLine: 5, inspectIndex: null, swapA: a, swapB: b,
        why: `The red boundary moves from ${lo - 1} to ${lo}, and mid moves from ${mid - 1} to ${mid}, because the value now at lo is settled.`,
        message: `Swap done. lo = ${lo}, mid = ${mid}.` })
    } else if (current === 1) {
      push({ phase: 'skip', activeLine: 6, inspectIndex: mid, swapA: null, swapB: null,
        why: `nums[${mid}] = 1 is already between the red and unknown regions, so it needs no swap.`,
        message: `A 1 already sits in the white region, so no swap is needed.` })
      mid += 1
      push({ phase: 'skip', activeLine: 7, inspectIndex: null, swapA: null, swapB: null,
        why: `mid moves from ${mid - 1} to ${mid}, so the next unchecked value at index ${mid} is inspected.`,
        message: `mid advances to ${mid}.` })
    } else {
      const a = mid
      const b = hi
      push({ phase: 'place_hi', activeLine: 9, inspectIndex: mid, swapA: a, swapB: b,
        why: `The 2 at nums[${mid}] belongs after every unknown value, so it is swapped with the blue boundary at index ${hi}.`,
        message: `A 2 joins the blue region. Swap nums[${a}] and nums[${b}].` })
      ;[nums[mid], nums[hi]] = [nums[hi], nums[mid]]
      hi -= 1
      push({ phase: 'place_hi', activeLine: 9, inspectIndex: mid, swapA: a, swapB: b,
        why: `hi moves from ${hi + 1} to ${hi}, but mid stays at ${mid} because the value just swapped in at nums[${mid}] is not inspected yet.`,
        message: `Swap done. hi = ${hi}. mid stays at ${mid} because the new value at nums[${mid}] is unchecked.` })
    }
  }

  push({ phase: 'done', activeLine: 10, inspectIndex: null, swapA: null, swapB: null,
    why: `mid = ${mid} is past hi = ${hi}, so the unknown region is empty and every value is in its region.`,
    message: `mid (${mid}) is past hi (${hi}). Sorted: [${nums.join(', ')}].` })
  return { input: [...input], result: nums, frames }
}

export const code = [
  'FUNCTION sortColors(nums)',
  '  lo ← 0; mid ← 0; hi ← length(nums) − 1',
  '  WHILE mid ≤ hi',
  '    IF nums[mid] = 0 THEN',
  '      SWAP nums[lo] and nums[mid]; lo ← lo + 1; mid ← mid + 1',
  '    ELSE IF nums[mid] = 1 THEN',
  '      mid ← mid + 1',
  '    ELSE',
  '      SWAP nums[mid] and nums[hi]; hi ← hi − 1',
  '  RETURN nums',
]

export const python = `def sort_colors(nums):
    lo, mid, hi = 0, 0, len(nums) - 1
    while mid <= hi:
        if nums[mid] == 0:
            nums[lo], nums[mid] = nums[mid], nums[lo]
            lo += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[hi] = nums[hi], nums[mid]
            hi -= 1
    return nums`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 8, 7: 9, 8: 10, 9: 11, 10: 13 }
