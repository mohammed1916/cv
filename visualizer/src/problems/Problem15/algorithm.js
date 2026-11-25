// Sort, fix the first value of each triple, then close the rest with two pointers.
// Equal neighbours are skipped so that every distinct triple is reported once.

export const phases = [
  { id: 'sort', label: 'Sort', description: 'Sort a copy of the values so equal values are adjacent and two pointers can move monotonically.' },
  { id: 'fix_i', label: 'Fix first value', description: 'Choose nums[i] as the first member and place l just after it and r at the end.' },
  { id: 'skip_i', label: 'Skip repeated first value', description: 'This first value equals the previous one, so every triple it could start was already found.' },
  { id: 'calc', label: 'Compute sum', description: 'Add nums[i], nums[l] and nums[r] and compare the sum with zero.' },
  { id: 'found', label: 'Record triple', description: 'The sum is zero, so the triple is recorded.' },
  { id: 'move_l', label: 'Move left pointer', description: 'Move l right: after a zero sum it avoids reusing the same triple, and after a negative sum it needs a larger value.' },
  { id: 'skip_l', label: 'Skip repeated second value', description: 'Skip values equal to the one just used at l, so duplicate triples are not recorded.' },
  { id: 'move_r', label: 'Move right pointer', description: 'The sum is positive, so move r left to find a smaller value.' },
  { id: 'done', label: 'Return triples', description: 'Return every distinct zero-sum triple.' },
]

// Official constraints: 3 <= nums.length <= 3000 and -10^5 <= nums[i] <= 10^5.
// Visual limit (not an official constraint): the step view shows at most 12 values.
export const VISUAL_LIMIT = 12

export function parseInput(raw) {
  let nums
  try {
    nums = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON array such as [-1, 0, 1, 2, -1, -4].')
  }
  if (!Array.isArray(nums)) throw new Error('nums must be a JSON array.')
  if (nums.length < 3 || nums.length > 3000) throw new Error('Official constraint: nums holds 3 to 3000 integers.')
  if (nums.some(value => !Number.isInteger(value) || Math.abs(value) > 100000)) {
    throw new Error('Official constraint: each value is an integer from -100000 to 100000.')
  }
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step view shows at most ${VISUAL_LIMIT} values. The solver itself accepts up to 3000.`)
  }
  return nums
}

export function buildTrace(nums) {
  const frames = []
  const result = []
  const n = nums.length
  const sorted = [...nums].sort((a, b) => a - b)
  const snapshot = (fields) => frames.push({
    i: null, l: null, r: null, sum: null, sorted: [...sorted], result: result.map(triple => [...triple]), ...fields,
  })

  if (n < 3) {
    snapshot({ phase: 'done', activeLine: 15, message: 'Fewer than three values: return an empty list.' })
    return { input: nums, result: [], frames }
  }

  snapshot({ phase: 'sort', activeLine: 2, message: `Sort a copy of the values: [${sorted.join(', ')}].` })

  for (let i = 0; i <= n - 3; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) {
      snapshot({ phase: 'skip_i', activeLine: 5, i, message: `nums[${i}] = ${sorted[i]} equals nums[${i - 1}], so this first value is skipped.` })
      continue
    }
    let l = i + 1
    let r = n - 1
    snapshot({ phase: 'fix_i', activeLine: 6, i, l, r, message: `Fix i = ${i} (value ${sorted[i]}). Set l = ${l} and r = ${r}.` })

    while (l < r) {
      const s = sorted[i] + sorted[l] + sorted[r]
      snapshot({ phase: 'calc', activeLine: 8, i, l, r, sum: s, message: `${sorted[i]} + ${sorted[l]} + ${sorted[r]} = ${s}.` })

      if (s === 0) {
        result.push([sorted[i], sorted[l], sorted[r]])
        snapshot({ phase: 'found', activeLine: 10, i, l, r, sum: s, message: `Sum is 0: triple [${sorted[i]}, ${sorted[l]}, ${sorted[r]}] recorded. Total ${result.length}.` })
        l++
        snapshot({ phase: 'move_l', activeLine: 11, i, l, r, sum: s, message: `Move l right to ${l} so the same pair is not used again.` })
        while (l < r && sorted[l] === sorted[l - 1]) {
          l++
          snapshot({ phase: 'skip_l', activeLine: 12, i, l, r, sum: s, message: `nums[${l - 1}] equals the value just used, so l moves on to ${l}.` })
        }
      } else if (s < 0) {
        l++
        snapshot({ phase: 'move_l', activeLine: 13, i, l, r, sum: s, message: `Sum ${s} is negative: move l right to ${l} for a larger value.` })
      } else {
        r--
        snapshot({ phase: 'move_r', activeLine: 14, i, l, r, sum: s, message: `Sum ${s} is positive: move r left to ${r} for a smaller value.` })
      }
    }
  }

  snapshot({ phase: 'done', activeLine: 15, message: `Done: ${result.length} distinct triple(s).` })
  return { input: nums, result: result.map(triple => [...triple]), frames }
}

export const code = [
  'FUNCTION threeSum(nums)',
  '  nums ← sorted copy of nums',
  '  result ← empty list',
  '  FOR i ← 0 TO length(nums) - 3',
  '    IF i > 0 AND nums[i] = nums[i-1] THEN CONTINUE',
  '    l ← i + 1, r ← length(nums) - 1',
  '    WHILE l < r',
  '      s ← nums[i] + nums[l] + nums[r]',
  '      IF s = 0 THEN',
  '        ADD [nums[i], nums[l], nums[r]] TO result',
  '        l ← l + 1',
  '        WHILE l < r AND nums[l] = nums[l-1] DO l ← l + 1',
  '      ELSE IF s < 0 THEN l ← l + 1',
  '      ELSE r ← r - 1',
  '  RETURN result',
]

export const python = `def three_sum(nums):
    nums = sorted(nums)
    result = []
    for i in range(len(nums) - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s == 0:
                result.append([nums[i], nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
            elif s < 0:
                l += 1
            else:
                r -= 1
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12, 12: 13, 13: 15, 14: 17, 15: 19 }
