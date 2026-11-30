// Sort, split at the middle, then interleave the reversed halves: the smaller half fills even
// positions and the larger half fills odd positions, so every pair is strictly ordered.
export const phases = [
  { id: 'init', label: 'Sort and split', description: 'Sort a copy, then split it at the middle. Each half is reversed so its largest value comes first.' },
  { id: 'process', label: 'Place value', description: 'Even positions take the next value from the smaller half, and odd positions take the next value from the larger half.' },
  { id: 'done', label: 'Complete', description: 'Every position is filled. The array is in wiggle order.' },
]

// Input is JSON: { "nums": [integers] }. Official bounds and the guarantee of a valid answer are not verified here.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "nums": [integers] }.')
  }
  if (!data || !Array.isArray(data.nums) || data.nums.length === 0 || !data.nums.every(Number.isInteger)) {
    throw new Error('Use { "nums": [integers] } with at least one number.')
  }
  return { nums: [...data.nums] }
}

export function buildTrace({ nums }) {
  const n = nums.length
  const ordered = [...nums].sort((a, b) => a - b)
  const mid = Math.floor((n - 1) / 2)
  const small = ordered.slice(0, mid + 1).reverse()
  const large = ordered.slice(mid + 1).reverse()
  const result = Array(n).fill(null)
  const frames = []
  const snapshot = fields => ({ ordered: [...ordered], small: [...small], large: [...large], result: [...result], index: null, slot: null, ...fields })

  frames.push(snapshot({ phase: 'init', activeLine: 5,
    why: 'Sorting puts neighbours in value order. Splitting at the middle gives a low half and a high half, and the reversed halves start from the largest needed value of each.',
    message: `Sorted: [${ordered.join(', ')}]. Small half (reversed): [${small.join(', ')}]. Large half (reversed): [${large.join(', ')}].` }))

  const smallWork = [...small]
  const largeWork = [...large]
  for (let i = 0; i < n; i += 1) {
    const even = i % 2 === 0
    const value = even ? smallWork.shift() : largeWork.shift()
    result[i] = value
    frames.push(snapshot({ phase: 'process', activeLine: 7, index: i, slot: even ? 'low' : 'high',
      small: [...smallWork], large: [...largeWork],
      why: even ? `Even index ${i} is a low slot, so it takes the next smaller-half value ${value}; the low slot must stay below its odd neighbour.` : `Odd index ${i} is a high slot, so it takes the next larger-half value ${value}; it must be above its even neighbours.`,
      message: `Index ${i} is ${even ? 'even (low slot): take the next smaller-half value' : 'odd (high slot): take the next larger-half value'} ${value}.` }))
  }

  frames.push(snapshot({ phase: 'done', activeLine: 8, index: null, slot: null, small: [], large: [], result: [...result],
    why: 'Every position has been filled from the two halves, so the pattern low, high, low, high holds for the whole array.',
    message: `Wiggle order: [${result.join(', ')}].` }))
  return { input: { nums }, result: [...result], frames }
}

export const code = [
  'FUNCTION wiggleSort(nums)',
  '  ordered ← sorted copy of nums',
  '  mid ← floor((n − 1) / 2)',
  '  small ← ordered[0..mid], reversed',
  '  large ← ordered[mid + 1..], reversed',
  '  FOR i FROM 0 TO n − 1',
  '    IF i is even THEN nums[i] ← POP(small) ELSE nums[i] ← POP(large)',
  '  RETURN nums',
]

export const python = `def wiggle_sort(nums):
    ordered = sorted(nums)
    mid = (len(nums) - 1) // 2
    small = ordered[:mid + 1][::-1]
    large = ordered[mid + 1:][::-1]
    for i in range(len(nums)):
        nums[i] = small.pop(0) if i % 2 == 0 else large.pop(0)
    return nums`

// Pseudocode line -> Python line (same order of operations).
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
