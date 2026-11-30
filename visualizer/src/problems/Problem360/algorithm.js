// Two pointers over the sorted input: the transformed values are extremal at the two ends when a parabola opens
// up (a >= 0, largest ends are placed from the back) or down (a < 0, smallest ends placed from the front).
export const phases = [
  { id: 'init', label: 'Start', description: 'Set the two ends and choose where the output fills: back for a ≥ 0, front for a < 0.' },
  { id: 'transform', label: 'Transform ends', description: 'Apply f(x) = a·x² + b·x + c to the value at each end.' },
  { id: 'merge', label: 'Place extreme', description: 'Place the larger (a ≥ 0) or smaller (a < 0) transformed end at the current output slot, then move that pointer inward.' },
  { id: 'done', label: 'Complete', description: 'Every slot is filled, so the output is sorted.' },
]

// Input: JSON {"nums": nondecreasing integers, "a","b","c": integers}.
// Official constraints (unverified against local statement text): nums sorted ascending; coefficients are integers.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"nums":[-4,-2,2,4],"a":1,"b":3,"c":5}.')
  }
  if (!Array.isArray(parsed.nums) || parsed.nums.length === 0) throw new Error('nums must be a non-empty array.')
  if (!parsed.nums.every(Number.isInteger)) throw new Error('nums must contain integers.')
  for (let i = 1; i < parsed.nums.length; i++) {
    if (parsed.nums[i] < parsed.nums[i - 1]) throw new Error('nums must be sorted in ascending order.')
  }
  for (const key of ['a', 'b', 'c']) {
    if (!Number.isInteger(parsed[key])) throw new Error(`${key} must be an integer.`)
  }
  return { nums: parsed.nums, a: parsed.a, b: parsed.b, c: parsed.c }
}

// Narration: each frame's `why` is built from that frame's own values. The first frame opens with the idea line.
const WHY = {
  init: f => `We do this step and repeat it until the two ends meet. The parabola is extreme at its ends, so we fill the output from the outside in, from the ${f.a >= 0 ? 'back' : 'front'} because a = ${f.a}.`,
  transform: f => `We transform both ends and compare them: the left end gives ${f.lv} and the right end gives ${f.rv}. The one that wins this comparison goes into the current slot.`,
  merge: f => `Slot ${f.pos} is filled from the ${f.a >= 0 ? 'back' : 'front'}. ${f.picked === 'left' ? 'The left end' : 'The right end'} holds the value that belongs there, so its pointer moves inward.`,
  done: f => `The loop stops here because the two pointers have crossed and every slot is filled. The sorted output is [${f.result.join(', ')}].`,
}
// Merge frames carry the comparison of the two transformed ends, read from the frame's own values.
const explain = frame => {
  const why = (WHY[frame.phase] ?? (() => frame.message))(frame)
  if (frame.phase !== 'merge') return { ...frame, why }
  const up = frame.a >= 0
  const op = up ? (frame.lv >= frame.rv ? '>=' : '<') : (frame.lv <= frame.rv ? '<=' : '>')
  return { ...frame, why, compare: { left: { label: 'Left end f(x)', value: frame.lv }, right: { label: 'Right end f(x)', value: frame.rv }, op,
    verdict: frame.picked === 'left' ? 'The left end wins, so its pointer moves inward.' : 'The right end wins, so its pointer moves inward.' } }
}

export function buildTrace({ nums, a, b, c }) {
  const frames = []
  const f = x => a * x * x + b * x + c
  const n = nums.length
  const transformed = nums.map(f)
  const result = Array(n).fill(null)
  let left = 0
  let right = n - 1
  let pos = a >= 0 ? n - 1 : 0
  const step = a >= 0 ? -1 : 1
  const push = fields => frames.push(explain({
    transformed: [...transformed],
    result: [...result],
    left,
    right,
    pos,
    a,
    ...fields,
  }))

  push({ phase: 'init', activeLine: 3, lv: null, rv: null, picked: null,
    message: `Fill from the ${a >= 0 ? 'back' : 'front'} because a = ${a} ${a >= 0 ? '≥' : '<'} 0.` })

  while (left <= right) {
    const lv = f(nums[left])
    const rv = f(nums[right])
    push({ phase: 'transform', activeLine: 7, lv, rv, picked: null,
      message: `Ends: f(${nums[left]}) = ${lv} and f(${nums[right]}) = ${rv}.` })
    if (a >= 0) {
      if (lv >= rv) {
        result[pos] = lv
        push({ phase: 'merge', activeLine: 9, lv, rv, picked: 'left', message: `${lv} ≥ ${rv}: place ${lv} at slot ${pos}, move left pointer.` })
        left += 1
      } else {
        result[pos] = rv
        push({ phase: 'merge', activeLine: 10, lv, rv, picked: 'right', message: `${rv} is larger: place ${rv} at slot ${pos}, move right pointer.` })
        right -= 1
      }
    } else if (lv <= rv) {
      result[pos] = lv
      push({ phase: 'merge', activeLine: 12, lv, rv, picked: 'left', message: `${lv} ≤ ${rv}: place ${lv} at slot ${pos}, move left pointer.` })
      left += 1
    } else {
      result[pos] = rv
      push({ phase: 'merge', activeLine: 13, lv, rv, picked: 'right', message: `${rv} is smaller: place ${rv} at slot ${pos}, move right pointer.` })
      right -= 1
    }
    pos += step
  }

  push({ phase: 'done', activeLine: 15, lv: null, rv: null, picked: null, message: `Done: [${result.join(', ')}].` })
  return { input: { nums, a, b, c }, result: [...result], frames }
}

export const code = [
  'FUNCTION sortTransformed(nums, a, b, c)',
  '  f(x) ← a·x² + b·x + c',
  '  n ← length(nums); result ← n zeros',
  '  left ← 0; right ← n − 1',
  '  pos, step ← (n − 1, −1) IF a ≥ 0 ELSE (0, +1)',
  '  WHILE left ≤ right DO',
  '    lv ← f(nums[left]); rv ← f(nums[right])',
  '    IF a ≥ 0 THEN',
  '      IF lv ≥ rv THEN result[pos] ← lv; left ← left + 1',
  '      ELSE result[pos] ← rv; right ← right − 1',
  '    ELSE',
  '      IF lv ≤ rv THEN result[pos] ← lv; left ← left + 1',
  '      ELSE result[pos] ← rv; right ← right − 1',
  '    pos ← pos + step',
  '  RETURN result',
]

export const python = `def sort_transformed_array(nums, a, b, c):
    def f(x):
        return a * x * x + b * x + c
    n = len(nums)
    result = [0] * n
    left, right = 0, n - 1
    pos, step = (n - 1, -1) if a >= 0 else (0, 1)
    while left <= right:
        lv, rv = f(nums[left]), f(nums[right])
        if a >= 0:
            if lv >= rv:
                result[pos] = lv
                left += 1
            else:
                result[pos] = rv
                right -= 1
        else:
            if lv <= rv:
                result[pos] = lv
                left += 1
            else:
                result[pos] = rv
                right -= 1
        pos += step
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 14, 11: 17, 12: 18, 13: 21, 14: 24, 15: 25 }
