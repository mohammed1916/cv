// Sort, fix the first value, then use two pointers over the rest. Every sum is compared with the
// target, and the sum with the smallest distance to the target is kept.

export const phases = [
  { id: 'init', label: 'Sort and seed', description: 'Sort a copy of the values and take the first three as the initial closest sum.' },
  { id: 'fix_i', label: 'Fix first value', description: 'Choose nums[i] as the first member and place l just after it and r at the end.' },
  { id: 'calc', label: 'Compute sum', description: 'Add the three chosen values and measure the distance from the target.' },
  { id: 'update', label: 'New closest', description: 'This sum is closer to the target than the closest sum so far, so it replaces it.' },
  { id: 'move_l', label: 'Move left pointer', description: 'The sum is below the target, so a larger sum needs a larger left value.' },
  { id: 'move_r', label: 'Move right pointer', description: 'The sum is at or above the target, so a smaller sum needs a smaller right value.' },
  { id: 'done', label: 'Return closest', description: 'Return the sum closest to the target.' },
]

// Official constraints: 3 <= nums.length <= 500, -1000 <= nums[i] <= 1000, -10^4 <= target <= 10^4.
// Visual limit (not an official constraint): the step view shows at most 30 values.
export const VISUAL_LIMIT = 30

export function parseInput(raw) {
  let input
  try {
    input = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON object such as {"nums": [-1, 2, 1, -4], "target": 1}.')
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Enter a JSON object with "nums" and "target".')
  const { nums, target } = input
  if (!Array.isArray(nums) || nums.length < 3 || nums.length > 500) throw new Error('Official constraint: nums holds 3 to 500 integers.')
  if (nums.some(value => !Number.isInteger(value) || Math.abs(value) > 1000)) {
    throw new Error('Official constraint: each value is an integer from -1000 to 1000.')
  }
  if (!Number.isInteger(target) || Math.abs(target) > 10000) throw new Error('Official constraint: target is an integer from -10000 to 10000.')
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step view shows at most ${VISUAL_LIMIT} values. The solver itself accepts up to 500.`)
  }
  return { nums, target }
}

export function buildTrace({ nums, target }) {
  const frames = []
  const n = nums.length
  const sorted = [...nums].sort((a, b) => a - b)
  let closest = sorted[0] + sorted[1] + sorted[2]
  const snapshot = (fields) => frames.push({
    i: null, l: null, r: null, sum: null, sorted: [...sorted], closest, diff: Math.abs(closest - target), target, why: '', compare: null, ...fields,
  })

  snapshot({ phase: 'init', activeLine: 3, why: `Sorted values ${sorted[0]}, ${sorted[1]} and ${sorted[2]} give the starting sum ${closest}, so the search has a real candidate.`, message: `Sort: [${sorted.join(', ')}]. Initial closest is ${closest}.` })

  for (let i = 0; i <= n - 3; i++) {
    let l = i + 1
    let r = n - 1
    snapshot({ phase: 'fix_i', activeLine: 5, why: `Index ${i} fixes ${sorted[i]}, so the pointers search the ${n - i - 1} values after it for a pair.`, i, l, r, message: `Fix i = ${i} (value ${sorted[i]}). Set l = ${l} and r = ${r}.` })

    while (l < r) {
      const s = sorted[i] + sorted[l] + sorted[r]
      const distance = Math.abs(s - target)
      snapshot({ phase: 'calc', activeLine: 7, why: `The sum ${s} uses ${sorted[i]}, ${sorted[l]} and ${sorted[r]}, and it is ${distance} away from ${target}.`, compare: { left: { label: 'sum', value: s }, right: { label: 'target', value: target }, op: s < target ? '<' : '>=', verdict: 'Below the target moves l up; at or above moves r down.' }, i, l, r, sum: s, message: `${sorted[i]} + ${sorted[l]} + ${sorted[r]} = ${s}, distance ${distance} from ${target}.` })

      if (distance < Math.abs(closest - target)) {
        const previous = Math.abs(closest - target)
        closest = s
        snapshot({ phase: 'update', activeLine: 8, why: `${s} is ${distance} from ${target}, closer than the previous best distance ${previous}, so it replaces the closest sum.`, compare: { left: { label: 'distance', value: distance }, right: { label: 'closest distance', value: previous }, op: '<', verdict: 'Closer, so this sum becomes the closest.' }, i, l, r, sum: s, message: `${s} is closer to ${target} (distance ${distance}), so it becomes the closest sum.` })
      }

      if (s < target) {
        l++
        snapshot({ phase: 'move_l', activeLine: 9, why: `${s} is below ${target}, so l moves from ${l - 1} to ${l} to try a larger value.`, compare: { left: { label: 'sum', value: s }, right: { label: 'target', value: target }, op: '<', verdict: 'Too small, so l moves right.' }, i, l, r, sum: s, message: `${s} < ${target}: move l right to ${l} for a larger sum.` })
      } else {
        r--
        snapshot({ phase: 'move_r', activeLine: 10, why: `${s} is at or above ${target}, so r moves from ${r + 1} to ${r} to try a smaller value.`, compare: { left: { label: 'sum', value: s }, right: { label: 'target', value: target }, op: '>=', verdict: 'Too large or equal, so r moves left.' }, i, l, r, sum: s, message: `${s} >= ${target}: move r left to ${r} for a smaller sum.` })
      }
    }
  }

  snapshot({ phase: 'done', activeLine: 11, why: `After every fixed value, ${closest} is the sum with the smallest distance to ${target}.`, message: `Done: the closest sum to ${target} is ${closest}.` })
  return { input: { nums, target }, result: closest, frames }
}

export const code = [
  'FUNCTION threeSumClosest(nums, target)',
  '  nums ← sorted copy of nums',
  '  closest ← nums[0] + nums[1] + nums[2]',
  '  FOR i ← 0 TO length(nums) - 3',
  '    l ← i + 1, r ← length(nums) - 1',
  '    WHILE l < r',
  '      s ← nums[i] + nums[l] + nums[r]',
  '      IF |s - target| < |closest - target| THEN closest ← s',
  '      IF s < target THEN l ← l + 1',
  '      ELSE r ← r - 1',
  '  RETURN closest',
]

export const python = `def three_sum_closest(nums, target):
    nums = sorted(nums)
    closest = nums[0] + nums[1] + nums[2]
    for i in range(len(nums) - 2):
        l, r = i + 1, len(nums) - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if abs(s - target) < abs(closest - target):
                closest = s
            if s < target:
                l += 1
            else:
                r -= 1
    return closest`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 12, 11: 14 }
