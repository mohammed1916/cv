// Two heaps with lazy deletion: small (max-heap) holds the lower half of the window, large (min-heap) the upper half.
export const phases = [
  { id: 'init', label: 'Start', description: 'Create two empty heaps, a count of values marked for deletion, and empty sizes.' },
  { id: 'insert', label: 'Insert', description: 'Clear stale tops, then put the new value into small when it is at most the top of small, otherwise into large.' },
  { id: 'expire', label: 'Expire', description: 'The value leaving the window is marked for deletion. It stays physically inside its heap until it reaches a top.' },
  { id: 'rebalance', label: 'Rebalance', description: 'Move tops between heaps so small holds ceil(window size / 2) live values, and small is never above large.' },
  { id: 'median', label: 'Median', description: 'Odd window: the top of small. Even window: the average of the tops of small and large.' },
  { id: 'done', label: 'Complete', description: 'Every window has a median. Return the list.' },
]

// Visual limit, not an official one: the walkthrough stores full heap snapshots in every frame,
// so it accepts at most 40 values. The official limit is nums.length <= 10^5 (see the solver below).
export const VISUAL_LIMIT = 40

// Official constraints (local-reference/leetcode/raw/sliding-window-median.json):
// 1 <= k <= nums.length <= 10^5 and -2^31 <= nums[i] <= 2^31 - 1.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON object with nums and k, for example {"nums":[1,3,-1],"k":3}.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Input must be a JSON object with nums and k, for example {"nums":[1,3,-1],"k":3}.')
  }
  const { nums, k } = value
  if (!Array.isArray(nums)) throw new Error('nums must be an array.')
  if (nums.length < 1) throw new Error('nums must have at least one value.')
  if (nums.length > VISUAL_LIMIT) throw new Error(`The walkthrough accepts at most ${VISUAL_LIMIT} values (a visual limit; the official limit is 10^5).`)
  nums.forEach((value, index) => {
    if (!Number.isInteger(value) || value < -(2 ** 31) || value > 2 ** 31 - 1) throw new Error(`nums[${index}] must be a 32-bit integer.`)
  })
  if (!Number.isInteger(k) || k < 1 || k > nums.length) throw new Error('k must satisfy 1 <= k <= nums.length.')
  return { nums, k }
}

// Array-backed binary heap. compare(a, b) < 0 means a belongs nearer the top.
class Heap {
  constructor(compare) {
    this.items = []
    this.compare = compare
  }

  get size() {
    return this.items.length
  }

  top() {
    return this.items[0]
  }

  push(value) {
    const items = this.items
    items.push(value)
    let index = items.length - 1
    while (index > 0) {
      const parent = (index - 1) >> 1
      if (this.compare(items[index], items[parent]) >= 0) break
      ;[items[index], items[parent]] = [items[parent], items[index]]
      index = parent
    }
  }

  pop() {
    const items = this.items
    const top = items[0]
    const last = items.pop()
    if (items.length > 0) {
      items[0] = last
      let index = 0
      for (;;) {
        const left = 2 * index + 1
        const right = left + 1
        let best = index
        if (left < items.length && this.compare(items[left], items[best]) < 0) best = left
        if (right < items.length && this.compare(items[right], items[best]) < 0) best = right
        if (best === index) break
        ;[items[index], items[best]] = [items[best], items[index]]
        index = best
      }
    }
    return top
  }

  snapshot() {
    return this.items.slice()
  }
}

// The solver. Returns the medians as numbers; each frame is a complete snapshot of the state.
export function buildTrace(parsed) {
  const { nums, k } = parsed
  const frames = []
  const small = new Heap((a, b) => b - a)
  const large = new Heap((a, b) => a - b)
  const delayed = new Map()
  let smallSize = 0
  let largeSize = 0
  const result = []

  // Pop stale values (marked for deletion) off the top of each heap.
  const prune = () => {
    while (small.size > 0 && (delayed.get(small.top()) ?? 0) > 0) {
      delayed.set(small.top(), delayed.get(small.top()) - 1)
      small.pop()
    }
    while (large.size > 0 && (delayed.get(large.top()) ?? 0) > 0) {
      delayed.set(large.top(), delayed.get(large.top()) - 1)
      large.pop()
    }
  }

  const push = fields => frames.push({
    k,
    i: null,
    inserted: null,
    expired: null,
    windowStart: null,
    windowEnd: null,
    median: null,
    smallSize,
    largeSize,
    small: small.snapshot(),
    large: large.snapshot(),
    delayed: [...delayed.entries()]
      .filter(([, count]) => count > 0)
      .sort((a, b) => a[0] - b[0])
      .map(([value, count]) => ({ value, count })),
    result: [...result],
    ...fields,
  })

  push({ phase: 'init', activeLine: 3, why: 'The window needs two heaps: small keeps the lower half, large keeps the upper half. Both start empty, so the median is always at a top.', message: `Window size k = ${k}. Both heaps start empty.` })

  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]
    const windowStart = Math.max(0, i - k + 1)
    prune()
    const top = smallSize > 0 ? small.top() : null
    let where
    if (smallSize === 0 || x <= small.top()) {
      small.push(x)
      smallSize++
      where = 'small'
    } else {
      large.push(x)
      largeSize++
      where = 'large'
    }
    push({ phase: 'insert', activeLine: 5, i, inserted: x, windowStart, windowEnd: i,
      why: `Each new value goes to the heap it belongs in. ${x} is compared with the top of small${top === null ? ', which is empty here, so it goes to small' : ` (${top})`}, so the lower and upper halves stay ordered.`,
      compare: top === null ? null : { left: { label: 'x', value: x }, right: { label: 'top of small', value: top }, op: where === 'small' ? '<=' : '>', verdict: where === 'small' ? 'At most the top, so it goes to small.' : 'Above the top, so it goes to large.' },
      message: `Insert ${x} into ${where}${top === null ? '' : ` (top of small was ${top})`}.` })

    if (i >= k) {
      const old = nums[i - k]
      // Decide which heap holds old before marking it: pruning can remove that copy from the top.
      prune()
      if (small.size > 0 && old <= small.top()) smallSize--
      else largeSize--
      delayed.set(old, (delayed.get(old) ?? 0) + 1)
      prune()
      push({ phase: 'expire', activeLine: 6, i, expired: old, why: `${old} is now outside the window. Removing it from the middle of a heap is slow, so it is marked and removed only when it reaches a top.`, windowStart: i - k + 1, windowEnd: i,
        message: `${old} leaves the window. It is marked for deletion and removed when it reaches a top.` })
    }

    prune()
    const size = smallSize + largeSize
    const target = Math.floor((size + 1) / 2)
    while (smallSize > target) {
      prune()
      large.push(small.pop())
      smallSize--
      largeSize++
    }
    while (smallSize < target) {
      prune()
      small.push(large.pop())
      largeSize--
      smallSize++
    }
    prune()
    push({ phase: 'rebalance', activeLine: 7, i, why: `small must hold the lower half of the ${size} live values, which is ${target}. Moving tops between the heaps restores that count.`, compare: { left: { label: 'small size', value: smallSize }, right: { label: 'Target', value: target }, op: '=', verdict: 'small now holds the lower half, so the median is at its top.' }, windowStart, windowEnd: i,
      message: `Live values: ${size}. small holds ${smallSize}, large holds ${largeSize}.` })

    if (i >= k - 1) {
      const median = k % 2 === 1 ? small.top() : (small.top() + large.top()) / 2
      result.push(median)
      push({ phase: 'median', activeLine: 9, i, median, why: k % 2 === 1 ? `The window has an odd size ${k}, so the median is the top of small, the middle value.` : `The window has an even size ${k}, so the median is the average of the tops of small and large.`, windowStart: i - k + 1, windowEnd: i,
        message: `Window [${nums.slice(i - k + 1, i + 1).join(', ')}]: median ${median}.` })
    }
  }

  push({ phase: 'done', activeLine: 10, why: 'The loop stops here because the window has reached the last value, so every window has its median. The list of medians is the answer.', message: `Done. ${result.length} medians.` })
  return { input: parsed, result: [...result], frames }
}

export const code = [
  'FUNCTION medianSlidingWindow(nums, k)',
  '  small ← empty max-heap; large ← empty min-heap',
  '  delayed ← empty counts; smallSize ← 0; largeSize ← 0; result ← []',
  '  FOR i FROM 0 TO length(nums) − 1 DO',
  '    PRUNE stale tops; INSERT nums[i] into small if small is empty or nums[i] ≤ top(small), else into large',
  '    IF i ≥ k THEN decide which heap holds nums[i − k], update its size, then mark it for lazy deletion',
  '    PRUNE stale tops; REBALANCE so smallSize = ceil(windowSize / 2)',
  '    IF i ≥ k − 1 THEN',
  '      APPEND median of the window TO result',
  '  RETURN result',
]

export const python = `import heapq
from collections import defaultdict

def median_sliding_window(nums, k):
    small = []                   # max-heap, stored as negated values
    large = []                   # min-heap
    delayed = defaultdict(int)   # expired values still sitting in a heap
    small_size = 0
    large_size = 0
    result = []

    def prune():
        while small and delayed[-small[0]] > 0:
            delayed[-small[0]] -= 1
            heapq.heappop(small)
        while large and delayed[large[0]] > 0:
            delayed[large[0]] -= 1
            heapq.heappop(large)

    for i, x in enumerate(nums):
        prune()
        if small_size == 0 or x <= -small[0]:
            heapq.heappush(small, -x)
            small_size += 1
        else:
            heapq.heappush(large, x)
            large_size += 1
        if i >= k:
            old = nums[i - k]
            prune()
            if small and old <= -small[0]:
                small_size -= 1
            else:
                large_size -= 1
            delayed[old] += 1
        prune()
        target = (small_size + large_size + 1) // 2
        while small_size > target:
            prune()
            heapq.heappush(large, -heapq.heappop(small))
            small_size -= 1
            large_size += 1
        while small_size < target:
            prune()
            heapq.heappush(small, -heapq.heappop(large))
            large_size -= 1
            small_size += 1
        prune()
        if i >= k - 1:
            if k % 2 == 1:
                result.append(float(-small[0]))
            else:
                result.append((-small[0] + large[0]) / 2)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 4, 2: 5, 3: 7, 4: 20, 5: 21, 6: 28, 7: 37, 8: 49, 9: 51, 10: 54 }
