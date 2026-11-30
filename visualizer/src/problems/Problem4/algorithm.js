// Median of Two Sorted Arrays: binary search for a cut in the shorter array, which fixes the cut in the other array.
export const phases = [
  { id: 'init', label: 'Start', description: 'Swap so the search runs on the shorter array, then set low and high around its cut.' },
  { id: 'partition', label: 'Choose cuts', description: 'Pick cutA by binary search; the cut in the other array (cutB) is derived so the left side has the right size.' },
  { id: 'evaluate', label: 'Check cut', description: 'A cut is valid when leftA ≤ rightB and leftB ≤ rightA.' },
  { id: 'found', label: 'Median found', description: 'The valid cut gives the median from the largest left value and the smallest right value.' },
  { id: 'move_left', label: 'Move high left', description: 'leftA is too large, so cutA must move left.' },
  { id: 'move_right', label: 'Move low right', description: 'leftB is too large, so cutA must move right.' },
  { id: 'done', label: 'Return', description: 'Return the median.' },
]

const LIMIT = 1000000

// Official constraints: each array has at most 1000 integers, the combined length is at least 1,
// values are integers in [-10^6, 10^6], and each array is sorted in non-decreasing order.
function parseArray(line, name) {
  const trimmed = line.trim()
  if (trimmed === '') return []
  return trimmed.split(',').map(part => {
    const token = part.trim()
    if (!/^-?\d+$/.test(token)) throw new Error(`${name} must hold whole numbers separated by commas.`)
    const value = Number(token)
    if (Math.abs(value) > LIMIT) throw new Error(`${name} values must be between -1000000 and 1000000.`)
    return value
  })
}

export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  const nums1 = parseArray(lines[0] ?? '', 'nums1')
  const nums2 = parseArray(lines[1] ?? '', 'nums2')
  if (nums1.length > 1000 || nums2.length > 1000) throw new Error('Each array may hold at most 1000 values.')
  if (nums1.length + nums2.length === 0) throw new Error('The two arrays must hold at least one value in total.')
  for (const [name, nums] of [['nums1', nums1], ['nums2', nums2]]) {
    if (nums.some((value, index) => index > 0 && value < nums[index - 1])) throw new Error(`${name} must be sorted in non-decreasing order.`)
  }
  return { nums1, nums2 }
}

const show = value => (value === Number.NEGATIVE_INFINITY ? '−∞' : value === Number.POSITIVE_INFINITY ? '+∞' : String(value))

export function buildTrace({ nums1, nums2 }) {
  const swapped = nums1.length > nums2.length
  const A = swapped ? nums2 : nums1
  const B = swapped ? nums1 : nums2
  const m = A.length
  const n = B.length
  const total = m + n
  const left = Math.floor((total + 1) / 2)
  const frames = []
  let low = 0
  let high = m
  const names = { A: swapped ? 'nums2' : 'nums1', B: swapped ? 'nums1' : 'nums2' }
  const emit = fields => frames.push({ swapped, searchName: names.A, otherName: names.B, m, n, total, left,
    low, high, cutA: null, cutB: null, leftA: null, rightA: null, leftB: null, rightB: null,
    conditionA: null, conditionB: null, answer: null, why: null, compare: null, ...fields })

  emit({ phase: 'init', activeLine: 5, why: `The search runs over the shorter array A, which has ${m} values, so the cut search stays small.`,
    message: swapped
      ? `nums1 is longer, so the search runs on nums2 (A) and nums1 is B.`
      : `The search runs on nums1 (A), which is not longer than nums2 (B).` })

  while (low <= high) {
    const cutA = Math.floor((low + high) / 2)
    const cutB = left - cutA
    const leftA = cutA === 0 ? Number.NEGATIVE_INFINITY : A[cutA - 1]
    const rightA = cutA === m ? Number.POSITIVE_INFINITY : A[cutA]
    const leftB = cutB === 0 ? Number.NEGATIVE_INFINITY : B[cutB - 1]
    const rightB = cutB === n ? Number.POSITIVE_INFINITY : B[cutB]
    const shared = { cutA, cutB, leftA, rightA, leftB, rightB }
    emit({ phase: 'partition', activeLine: 8, ...shared, why: `Cut A after ${cutA} values; cut B must then hold ${left} − ${cutA} = ${cutB} values so the left side has ${left}.`,
      message: `Try cutA = ${cutA}, so cutB = ${left} − ${cutA} = ${cutB}.` })

    const conditionA = leftA <= rightB
    const conditionB = leftB <= rightA
    emit({ phase: 'evaluate', activeLine: 10, ...shared, conditionA, conditionB,
      why: `Compare leftA ${show(leftA)} with rightB ${show(rightB)}, and leftB ${show(leftB)} with rightA ${show(rightA)}.`,
      compare: { left: { label: 'leftA', value: show(leftA) }, right: { label: 'rightB', value: show(rightB) }, op: conditionA ? '<=' : '>', verdict: conditionA ? 'leftA fits before rightB.' : 'leftA is too large for rightB.' },
      message: `Check: leftA (${show(leftA)}) ≤ rightB (${show(rightB)}) is ${conditionA}; leftB (${show(leftB)}) ≤ rightA (${show(rightA)}) is ${conditionB}.` })

    if (conditionA && conditionB) {
      const leftMax = Math.max(leftA, leftB)
      const rightMin = Math.min(rightA, rightB)
      const even = total % 2 === 0
      const median = even ? (leftMax + rightMin) / 2 : leftMax
      emit({ phase: 'found', activeLine: even ? 11 : 12, ...shared, conditionA, conditionB, answer: median,
        why: total % 2 === 0 ? `The middle pair is ${show(leftMax)} and ${show(rightMin)}, so the median is their average.` : `Total ${total} is odd, so the median is ${show(leftMax)}, the largest value on the left.`,
        message: even
          ? `Valid cut. Even total: median = (${show(leftMax)} + ${show(rightMin)}) / 2 = ${median}.`
          : `Valid cut. Odd total: median = max of the left side = ${median}.` })
      emit({ phase: 'done', activeLine: even ? 11 : 12, ...shared, conditionA, conditionB, answer: median,
        why: `The valid cut gives the median ${median}, so the function returns it.`,
        message: `Return ${median}.` })
      return { input: { nums1, nums2 }, result: median, frames }
    }

    if (leftA > rightB) {
      high = cutA - 1
      emit({ phase: 'move_left', activeLine: 13, ...shared, conditionA, conditionB,
      why: `leftA ${show(leftA)} is larger than rightB ${show(rightB)}, so cut A moves left and high becomes ${high}.`,
      compare: { left: { label: 'leftA', value: show(leftA) }, right: { label: 'rightB', value: show(rightB) }, op: '>', verdict: 'leftA is larger, so cutA moves left.' },
        message: `leftA (${show(leftA)}) is larger than rightB (${show(rightB)}), so cutA moves left: high = ${high}.` })
    } else {
      low = cutA + 1
      emit({ phase: 'move_right', activeLine: 14, ...shared, conditionA, conditionB,
      why: `leftB ${show(leftB)} is larger than rightA ${show(rightA)}, so cut A moves right and low becomes ${low}.`,
      compare: { left: { label: 'leftB', value: show(leftB) }, right: { label: 'rightA', value: show(rightA) }, op: '>', verdict: 'leftB is larger, so cutA moves right.' },
        message: `leftB (${show(leftB)}) is larger than rightA (${show(rightA)}), so cutA moves right: low = ${low}.` })
    }
  }

  // Unreachable for sorted input, which parseInput guarantees. Kept so the trace never claims a median it did not find.
  throw new Error('Binary search ended without a valid cut; the inputs are not sorted.')
}

export const code = [
  'FUNCTION findMedianSortedArrays(nums1, nums2)',
  '  IF length(nums1) > length(nums2) THEN swap nums1 and nums2',
  '  m ← length(nums1), n ← length(nums2)',
  '  left ← (m + n + 1) div 2',
  '  low ← 0, high ← m',
  '  WHILE low ≤ high',
  '    cutA ← (low + high) div 2',
  '    cutB ← left − cutA',
  '    leftA, rightA, leftB, rightB ← the values beside each cut (±∞ at the ends)',
  '    IF leftA ≤ rightB AND leftB ≤ rightA THEN',
  '      IF (m + n) is even THEN RETURN (max(leftA, leftB) + min(rightA, rightB)) / 2',
  '      RETURN max(leftA, leftB)',
  '    ELSE IF leftA > rightB THEN high ← cutA − 1',
  '    ELSE low ← cutA + 1',
]

export const python = `class Solution:
    def findMedianSortedArrays(self, nums1, nums2):
        if len(nums1) > len(nums2):
            nums1, nums2 = nums2, nums1
        m, n = len(nums1), len(nums2)
        left = (m + n + 1) // 2
        low, high = 0, m
        while low <= high:
            cut1 = (low + high) // 2
            cut2 = left - cut1
            left1 = nums1[cut1 - 1] if cut1 > 0 else float('-inf')
            right1 = nums1[cut1] if cut1 < m else float('inf')
            left2 = nums2[cut2 - 1] if cut2 > 0 else float('-inf')
            right2 = nums2[cut2] if cut2 < n else float('inf')
            if left1 <= right2 and left2 <= right1:
                if (m + n) % 2 == 0:
                    return (max(left1, left2) + min(right1, right2)) / 2
                return max(left1, left2)
            if left1 > right2:
                high = cut1 - 1
            else:
                low = cut1 + 1
        raise ValueError("inputs must be sorted")`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 15, 11: 17, 12: 18, 13: 20, 14: 22 }
