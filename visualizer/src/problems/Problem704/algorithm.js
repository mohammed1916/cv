// Classic binary search on a sorted array, halving the interval [left, right] until the target is found or the interval is empty.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set left to the first index and right to the last index.' },
  { id: 'while_check', label: 'Check interval', description: 'The loop continues while left <= right, so at least one candidate remains.' },
  { id: 'calc_mid', label: 'Midpoint', description: 'Compute mid without overflow: left + (right - left) // 2.' },
  { id: 'check_target', label: 'Compare with target', description: 'Compare nums[mid] with the target.' },
  { id: 'found', label: 'Found', description: 'nums[mid] equals the target, so return mid.' },
  { id: 'check_less', label: 'Is it smaller?', description: 'nums[mid] is not the target. Decide which half can still hold it.' },
  { id: 'update_left', label: 'Search right half', description: 'nums[mid] is smaller than the target, so discard the left half.' },
  { id: 'check_greater', label: 'Search left half', description: 'nums[mid] is larger than the target, so the target can only be on the left.' },
  { id: 'update_right', label: 'Shrink right', description: 'Discard mid and everything to its right.' },
  { id: 'done', label: 'Finish', description: 'Return the found index, or -1 when left has passed right.' },
]

// Official constraints: 1 <= nums.length <= 10^4, -10^4 < nums[i], target < 10^4, nums strictly increasing.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be JSON such as {"nums":[-1,0,3],"target":3}.')
  }
  const { nums, target } = parsed ?? {}
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1 || nums.length > 10000) throw new Error('nums must have between 1 and 10000 values.')
  if (!nums.every(Number.isInteger)) throw new Error('Every nums value must be an integer.')
  if (!Number.isInteger(target)) throw new Error('target must be an integer.')
  if (!nums.every((value, i) => i === 0 || value > nums[i - 1])) throw new Error('nums must be strictly increasing (sorted with no duplicates).')
  if (!nums.every(value => value > -10000 && value < 10000) || target <= -10000 || target >= 10000) {
    throw new Error('Values and target must be strictly between -10000 and 10000.')
  }
  return { nums, target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  let left = 0
  let right = nums.length - 1
  const at = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, nums: [...nums], target, left, right, mid: extra.mid ?? null, foundIndex: extra.foundIndex ?? -1,
  })

  at('init', 2, `Start with left = 0 and right = ${right}.`)
  let result = -1
  while (true) {
    at('while_check', 3, left <= right ? `left (${left}) <= right (${right}), so keep searching.` : `left (${left}) > right (${right}), stop.`)
    if (left > right) break
    const mid = left + Math.floor((right - left) / 2)
    at('calc_mid', 4, `mid = ${left} + (${right} - ${left}) // 2 = ${mid}.`, { mid })
    at('check_target', 5, `Is nums[${mid}] = ${nums[mid]} equal to target ${target}?`, { mid })
    if (nums[mid] === target) {
      result = mid
      at('found', 5, `Yes. Target found at index ${mid}.`, { mid, foundIndex: mid })
      break
    }
    at('check_less', 6, `No. Is nums[${mid}] = ${nums[mid]} less than ${target}?`, { mid })
    if (nums[mid] < target) {
      left = mid + 1
      at('update_left', 6, `Yes. Target lies to the right, so left = ${left}.`, { mid })
    } else {
      at('check_greater', 7, `No, ${nums[mid]} is greater than ${target}. Target lies to the left.`, { mid })
      right = mid - 1
      at('update_right', 7, `right = ${right}.`, { mid })
    }
  }
  at('done', 8, result === -1 ? 'Interval is empty, so return -1.' : `Return ${result}.`, { foundIndex: result })
  return { input: { nums, target }, result, frames }
}

export const code = [
  'FUNCTION search(nums, target)',
  '  left ← 0; right ← length(nums) - 1',
  '  WHILE left <= right',
  '    mid ← left + (right - left) // 2',
  '    IF nums[mid] = target THEN RETURN mid',
  '    ELSE IF nums[mid] < target THEN left ← mid + 1',
  '    ELSE right ← mid - 1',
  '  RETURN -1',
]

export const python = `def search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = left + (right - left) // 2
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9, 8: 11 }
