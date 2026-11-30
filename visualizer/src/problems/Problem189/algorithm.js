// Rotate Array: reverse the whole array, then reverse the first k and the remaining n - k items.
// Official limits (local archive): 1 <= n <= 100000, 0 <= k <= 100000, 32-bit signed values.
// Visual limit: each frame stores a full copy of the array, so the trace shows up to 64 items.

export const VISUAL_MAX_ITEMS = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Reduce k modulo the length, so each full lap is removed.' },
  { id: 'reverse-all', label: 'Reverse all', description: 'Reverse the whole array. The items that must wrap to the front are now at the start.' },
  { id: 'reverse-head', label: 'Reverse head', description: 'Reverse the first k items to restore their original order.' },
  { id: 'reverse-tail', label: 'Reverse tail', description: 'Reverse the remaining n - k items to restore their original order.' },
  { id: 'done', label: 'Complete', description: 'The array is rotated right by k steps, in place.' },
]

export const code = [
  'FUNCTION rotate(nums, k)',
  '  n ← length(nums); k ← k mod n',
  '  IF k = 0 THEN RETURN (nothing moves)',
  '  reverse(nums, 0, n-1)',
  '  reverse(nums, 0, k-1)',
  '  reverse(nums, k, n-1)',
  'FUNCTION reverse(nums, lo, hi)',
  '  WHILE lo < hi',
  '    SWAP nums[lo] and nums[hi]; lo ← lo+1; hi ← hi-1',
]

export const python = `def rotate(nums, k):
    n = len(nums)
    k %= n
    if k == 0:
        return
    def reverse(lo, hi):
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
            hi -= 1
    reverse(0, n - 1)
    reverse(0, k - 1)
    reverse(k, n - 1)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 11, 5: 12, 6: 13, 7: 6, 8: 7, 9: 8 }

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"nums": [1, 2, 3], "k": 1}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object with nums and k.')
  const { nums, k } = data
  if (!Array.isArray(nums) || nums.length < 1) throw new Error('nums must be a non-empty array.')
  if (nums.length > VISUAL_MAX_ITEMS) throw new Error(`This teaching trace shows up to ${VISUAL_MAX_ITEMS} items (visual limit; the official limit is 100000).`)
  if (!nums.every(v => Number.isInteger(v) && v >= -2147483648 && v <= 2147483647)) throw new Error('Each value must be a 32-bit signed integer.')
  if (!Number.isInteger(k) || k < 0 || k > 100000) throw new Error('k must be an integer from 0 to 100000.')
  return { nums: [...nums], k }
}

export function buildTrace({ nums, k }) {
  const n = nums.length
  const work = [...nums]
  const eff = k % n
  const frames = []
  const push = fields => frames.push({
    n, k, effectiveK: eff, nums: work.slice(), lo: -1, hi: -1, segLo: -1, segHi: -1,
    segment: null, result: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `We reverse one block of positions and repeat it until all three reversals are done. Here n = ${n}, and k = ${k} wraps to ${eff} because a full lap of ${n} changes nothing.`, compare: null, message: `n = ${n}; k = ${k} mod ${n} = ${eff}.` })
  if (eff === 0) {
    push({ phase: 'done', activeLine: 3, why: `The check IF k = 0 is true, so there is nothing to reverse. The loop stops here because no rotation is needed.`, compare: { left: { label: 'Effective k', value: eff }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal to zero, so the function returns with the array unchanged.' }, result: work.slice(), message: 'k mod n is 0, so every item stays where it is.' })
    return { input: { nums: [...nums], k }, result: work.slice(), frames }
  }

  const reverse = (lo0, hi0, phase, callLine, reason) => {
    let lo = lo0
    let hi = hi0
    push({ phase, segment: phase, activeLine: callLine, lo, hi, segLo: lo0, segHi: hi0, why: reason, compare: null, message: `Reverse positions ${lo0}..${hi0}.` })
    while (lo < hi) {
      ;[work[lo], work[hi]] = [work[hi], work[lo]]
      push({ phase, segment: phase, activeLine: 9, lo, hi, segLo: lo0, segHi: hi0,
        why: `The left pointer ${lo} is still before the right pointer ${hi}, so the two values swap. Each swap moves the outer pair toward the middle of positions ${lo0}..${hi0}.`,
        compare: { left: { label: 'Left index', value: lo }, right: { label: 'Right index', value: hi }, op: '<', verdict: 'Left is before right, so the loop swaps and moves both pointers inward.' },
        message: `Swap positions ${lo} and ${hi}.` })
      lo++
      hi--
    }
  }

  reverse(0, n - 1, 'reverse-all', 4, `Reversing the whole array moves the last ${eff} item(s) to the front, in reverse order. Their order is fixed in the next two steps.`)
  reverse(0, eff - 1, 'reverse-head', 5, `The first ${eff} item(s) are now in reverse order, so reversing positions 0..${eff - 1} puts them back in their original order.`)
  reverse(eff, n - 1, 'reverse-tail', 6, `The remaining ${n - eff} item(s) are also reversed, so reversing positions ${eff}..${n - 1} restores their original order.`)
  push({ phase: 'done', activeLine: 6, why: `The loop stops here because the left and right pointers have met in every reversal, so all three reversals are finished. The array is rotated right by ${eff}.`, compare: null, result: work.slice(), message: `Done. Rotated right by ${eff} position(s).` })
  return { input: { nums: [...nums], k }, result: work.slice(), frames }
}
