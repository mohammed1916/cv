export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.nums) || !Number.isInteger(data.k)) {
    throw new Error('Use {"nums": [...], "k": n} with a 0/1 array and an integer k.')
  }
  const { nums, k } = data
  if (nums.length < 1 || nums.length > 12) throw new Error('nums must have 1 to 12 entries.')
  if (nums.some(v => v !== 0 && v !== 1)) throw new Error('nums entries must be 0 or 1.')
  if (k < 1 || k > nums.length) throw new Error(`k must be an integer from 1 to ${nums.length}.`)
  return { nums, k }
}

// Bit at index j after the flips started so far: the original bit XOR the parity of windows covering j.
function effectiveBits(nums, flipped, k) {
  return nums.map((bit, j) => {
    let covering = 0
    for (let s = Math.max(0, j - k + 1); s <= j; s++) covering += flipped[s]
    return bit ^ (covering % 2)
  })
}

export function buildTrace(input) {
  const { nums, k } = input
  const n = nums.length
  const flipped = Array(n).fill(0)
  let active = 0
  let count = 0
  const frames = [{ phase: 'start', activeLine: L('set flipped to'), pythonLine: P('flipped = [0] * n'), i: -1, flipped: [...flipped], bits: [...nums], active, count, result: null, why: 'We scan the bits left to right and repeat for each index until the last one, flipping a window only when a 0 has no flip covering it. Nothing is flipped yet.', compare: null, message: `Scan left to right. A window of ${k} starting at i flips bits i to i+${k - 1}.` }]
  let result = null
  for (let i = 0; i < n; i++) {
    if (i >= k) {
      active ^= flipped[i - k]
      frames.push({ phase: 'expire', activeLine: L('remove flipped at i - k'), pythonLine: P('active ^= flipped[i - k]'), i, flipped: [...flipped], bits: effectiveBits(nums, flipped, k), active, count, result: null, why: `The window that started at ${i - k} stops covering index ${i}, so its flip leaves the parity. The parity covering ${i} is now ${active}.`, compare: null, message: `Index ${i}: the window that started at ${i - k} no longer covers it, so the flip parity is ${active}.` })
    }
    if (nums[i] !== active) {
      frames.push({ phase: 'scan', activeLine: L('if nums at i equals active'), pythonLine: P('if nums[i] == active:'), i, flipped: [...flipped], bits: effectiveBits(nums, flipped, k), active, count, result: null, why: `The loop reads bit ${i} as ${nums[i]} against the parity ${active}. They differ, so the bit is already 1 after the flips and no window starts here.`, compare: { left: { label: 'bit', value: nums[i] }, right: { label: 'parity', value: active }, op: '≠', verdict: 'They differ, so the bit is already 1. Move on.' }, message: `Index ${i} reads ${nums[i]} with flip parity ${active}, which is already 1. No flip here.` })
      continue
    }
    if (i + k > n) {
      result = -1
      frames.push({ phase: 'impossible', activeLine: L('return -1'), pythonLine: P('return -1'), i, flipped: [...flipped], bits: effectiveBits(nums, flipped, k), active, count, result, why: `The loop stops here. A window of ${k} from ${i} would end at index ${i + k - 1}, past the last index ${n - 1}, so no flip can fix this 0. The loop breaks with -1.`, compare: { left: { label: 'i + k', value: i + k }, right: { label: 'n', value: n }, op: '>', verdict: 'The window does not fit, so the search stops with -1.' }, message: `Index ${i} is 0 but a window of ${k} starting here would run past the end. Return -1.` })
      break
    }
    flipped[i] = 1
    active ^= 1
    count++
    frames.push({ phase: 'flip', activeLine: L('toggle active'), pythonLine: P('active ^= 1'), i, flipped: [...flipped], bits: effectiveBits(nums, flipped, k), active, count, result: null, why: `The bit ${nums[i]} matches the parity ${active ^ 1} from before this flip, so it reads 0. The only window that can fix this bit starts here, so the flip is forced.`, compare: { left: { label: 'bit', value: nums[i] }, right: { label: 'parity', value: active ^ 1 }, op: '=', verdict: 'They match, so this 0 needs a flip starting here.' }, message: `Index ${i} is 0 with no pending flip. Flip the window starting at ${i}; ${count} flip${count === 1 ? '' : 's'} so far.` })
  }
  if (result === null) {
    result = count
    frames.push({ phase: 'done', activeLine: L('return count'), pythonLine: P('return count'), i: -1, flipped: [...flipped], bits: effectiveBits(nums, flipped, k), active, count, result, why: `The loop has finished every index without returning -1, so every bit reads 1. The loop stops here and returns the count of ${count} flip(s).`, compare: null, message: `Every bit is 1. Minimum flips: ${count}.` })
  }
  return { input, result, frames }
}

export const code = `minimum k-bit flips (nums, k):
  set n to the length of nums
  set flipped to n zeros, meaning no window starts at any index yet
  set active to 0, the parity of flips covering the current index
  set count to 0
  for each index i from 0 to n - 1:
    if i is at least k then
      remove flipped at i - k from active, since that window stops covering i
    if nums at i equals active then
      if i + k is greater than n then
        return -1
      set flipped at i to 1, toggle active, and add 1 to count
  return count`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def min_k_bit_flips(nums, k):
    n = len(nums)
    flipped = [0] * n
    active = 0
    count = 0
    for i in range(n):
        if i >= k:
            active ^= flipped[i - k]
        if nums[i] == active:
            if i + k > n:
                return -1
            flipped[i] = 1
            active ^= 1
            count += 1
    return count
`
