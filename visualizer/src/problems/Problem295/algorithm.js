// Two heaps: small is a max-heap for the lower half (stored as negatives in a min-heap),
// large is a min-heap for the upper half. Sizes differ by at most one after each insert.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with two empty heaps: small holds the lower half as a max-heap, large holds the upper half as a min-heap.' },
  { id: 'push_small', label: 'Push to small', description: 'Insert the new number into the max-heap of the lower half.' },
  { id: 'balance_order', label: 'Fix order', description: 'If the largest lower value is above the smallest upper value, move it up to large.' },
  { id: 'balance_size_sl', label: 'Shift to large', description: 'Small now holds two more values than large, so move its largest value to large.' },
  { id: 'balance_size_ls', label: 'Shift to small', description: 'Large holds more values than small, so move its smallest value back to small.' },
  { id: 'median', label: 'Median', description: 'Equal sizes: average the two heap tops. Otherwise small holds one extra value and its top is the median.' },
]

// Recalled official bounds (not verified against a local raw statement):
// -10^5 <= num <= 10^5 and at most 5 * 10^4 calls. Every addNum is followed by a findMedian.
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the stream as a JSON array of integers, for example [3, 1, 2].')
  }
  if (!Array.isArray(nums)) throw new Error('The stream must be a JSON array of integers.')
  if (nums.length === 0) throw new Error('Add at least one number before asking for the median.')
  if (nums.length > 50000) throw new Error('The problem allows at most 50000 calls.')
  nums.forEach((value, index) => {
    if (!Number.isInteger(value)) throw new Error(`Entry ${index} is not an integer.`)
    if (Math.abs(value) > 100000) throw new Error(`Entry ${index} is outside -100000..100000.`)
  })
  return nums
}

// Min-heap helpers on plain arrays.
function heapPush(heap, value) {
  heap.push(value)
  let i = heap.length - 1
  while (i > 0) {
    const parent = Math.floor((i - 1) / 2)
    if (heap[parent] <= heap[i]) break
    ;[heap[parent], heap[i]] = [heap[i], heap[parent]]
    i = parent
  }
}

function heapPop(heap) {
  const top = heap[0]
  const last = heap.pop()
  if (heap.length > 0) {
    heap[0] = last
    let i = 0
    for (;;) {
      const left = 2 * i + 1
      const right = left + 1
      let smallest = i
      if (left < heap.length && heap[left] < heap[smallest]) smallest = left
      if (right < heap.length && heap[right] < heap[smallest]) smallest = right
      if (smallest === i) break
      ;[heap[i], heap[smallest]] = [heap[smallest], heap[i]]
      i = smallest
    }
  }
  return top
}

export function buildTrace(nums) {
  const frames = []
  const small = [] // stores negatives, so the minimum is the largest lower value
  const large = []
  const medians = []
  // Every frame copies the heaps, so later mutations never leak into earlier frames.
  const snap = fields => ({
    small: small.map(value => -value), // heap-array order, actual values
    large: [...large],
    medians: [...medians],
    ...fields,
  })

  frames.push(snap({ phase: 'init', activeLine: 2, num: null, side: null, moved: null, median: null,
    why: 'We push each number into the two heaps and repeat until the stream ends, reporting the median after every add. Both heaps are empty, so there is no median yet.',
    compare: null,
    message: 'Two empty heaps: small (max-heap) and large (min-heap).' }))

  for (const [index, num] of nums.entries()) {
    heapPush(small, -num)
    frames.push(snap({ phase: 'push_small', activeLine: 4, num, side: 'small', moved: null, median: null,
      why: `${num} is new, so it goes into small, the lower half. The order and size checks come next.`,
      compare: null,
      message: `Push ${num} onto small.` }))

    if (small.length > 0 && large.length > 0 && -small[0] > large[0]) {
      const lowTop = -small[0]
      const highTop = large[0]
      const moved = -heapPop(small)
      heapPush(large, moved)
      frames.push(snap({ phase: 'balance_order', activeLine: 6, num, side: 'large', moved, median: null,
        why: `The largest lower value ${lowTop} is above the smallest upper value ${highTop}, so the halves are out of order. ${moved} moves to large to fix it.`,
        compare: { left: { label: 'Largest lower value', value: lowTop }, right: { label: 'Smallest upper value', value: highTop }, op: '>', verdict: 'Out of order, so the top of small moves to large.' },
        message: `${moved} is above the smallest upper value, so it moves to large.` }))
    }

    if (small.length > large.length + 1) {
      const smallSize = small.length
      const largeSize = large.length
      const moved = -heapPop(small)
      heapPush(large, moved)
      frames.push(snap({ phase: 'balance_size_sl', activeLine: 8, num, side: 'large', moved, median: null,
        why: `Small has ${smallSize} values and large has ${largeSize}. Small may hold at most one extra, so ${moved} moves across to large.`,
        compare: { left: { label: 'Lower half size', value: smallSize }, right: { label: 'Upper half size + 1', value: largeSize + 1 }, op: '>', verdict: 'Too many in small, so one value moves to large.' },
        message: `Small has two extra values, so ${moved} moves to large.` }))
    }

    if (large.length > small.length) {
      const largeSize = large.length
      const smallSize = small.length
      const moved = heapPop(large)
      heapPush(small, -moved)
      frames.push(snap({ phase: 'balance_size_ls', activeLine: 10, num, side: 'small', moved, median: null,
        why: `Large has ${largeSize} values and small has ${smallSize}. The lower half must be at least as big, so ${moved} moves back to small.`,
        compare: { left: { label: 'Upper half size', value: largeSize }, right: { label: 'Lower half size', value: smallSize }, op: '>', verdict: 'Large is ahead, so its smallest value moves to small.' },
        message: `Large has more values, so ${moved} moves back to small.` }))
    }

    const balanced = small.length === large.length
    const median = balanced ? (-small[0] + large[0]) / 2 : -small[0]
    medians.push(median)
    const isLast = index === nums.length - 1
    const stopNote = isLast ? ' This was the last number, so the loop stops here and the answers are complete.' : ''
    frames.push(snap({ phase: 'median', activeLine: balanced ? 13 : 14, num, side: null, moved: null, median,
      why: balanced
        ? `The heaps hold equal counts, so the median is the mean of the two tops: (${-small[0]} + ${large[0]}) / 2 = ${median}.${stopNote}`
        : `Small holds one extra value, so its top ${-small[0]} is the median.${stopNote}`,
      compare: { left: { label: 'Lower half size', value: small.length }, right: { label: 'Upper half size', value: large.length }, op: balanced ? '=' : '!=', verdict: balanced ? 'Equal, so average the two tops.' : 'Small is one larger, so its top is the median.' },
      message: `Median after ${num}: ${median}.` }))
  }

  return { input: nums, result: medians, frames }
}

export const code = [
  'CLASS MedianFinder',
  '  small ← max-heap (lower half), large ← min-heap (upper half)',
  '  PROCEDURE addNum(num)',
  '    push num onto small',
  '    IF small and large are both non-empty AND max(small) > min(large) THEN',
  '      move max(small) to large',
  '    IF size(small) > size(large) + 1 THEN',
  '      move max(small) to large',
  '    IF size(large) > size(small) THEN',
  '      move min(large) to small',
  '  FUNCTION findMedian()',
  '    IF size(small) = size(large) THEN',
  '      RETURN (max(small) + min(large)) / 2',
  '    RETURN max(small)',
]

export const python = `import heapq

class MedianFinder:
    def __init__(self):
        self.small = []  # max-heap stored as negatives
        self.large = []  # min-heap

    def addNum(self, num):
        heapq.heappush(self.small, -num)
        if self.small and self.large and -self.small[0] > self.large[0]:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.small) > len(self.large) + 1:
            heapq.heappush(self.large, -heapq.heappop(self.small))
        if len(self.large) > len(self.small):
            heapq.heappush(self.small, -heapq.heappop(self.large))

    def findMedian(self):
        if len(self.small) == len(self.large):
            return (-self.small[0] + self.large[0]) / 2
        return float(-self.small[0])`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 5, 3: 8, 4: 9, 5: 10, 6: 11, 7: 12, 8: 13, 9: 14, 10: 15, 11: 17, 12: 18, 13: 19, 14: 20 }
