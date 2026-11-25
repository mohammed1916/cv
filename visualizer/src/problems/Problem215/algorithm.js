// Kth largest via a size-k min-heap. The heap is a real binary heap (array layout),
// so every frame shows the sift-up and sift-down moves the heap actually performs.
// Visual limit (not an algorithm limit): at most 12 numbers keep the trace readable.
export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty min-heap that holds at most k values.' },
  { id: 'push', label: 'Push', description: 'Append the next number at the end of the heap array.' },
  { id: 'siftUp', label: 'Sift up', description: 'Swap the new value with its parent while it is smaller.' },
  { id: 'keep', label: 'Keep', description: 'The heap has at most k values, so nothing is removed.' },
  { id: 'pop', label: 'Remove minimum', description: 'The heap has k + 1 values, so the root minimum is discarded.' },
  { id: 'siftDown', label: 'Sift down', description: 'Move the last value to the root and swap it down toward the smaller child.' },
  { id: 'done', label: 'Answer', description: 'The root holds the kth largest value.' },
]

// Official constraints: 1 <= k <= nums.length <= 10^5 and -10^4 <= nums[i] <= 10^4.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"nums": [...], "k": 2}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.nums)) throw new Error('nums must be an array.')
  const nums = parsed.nums
  if (nums.length < 1 || nums.length > 100000) throw new Error('nums must have between 1 and 10^5 values.')
  if (!nums.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) {
    throw new Error('Each number must be an integer from -10^4 to 10^4.')
  }
  const k = parsed.k
  if (!Number.isInteger(k) || k < 1 || k > nums.length) throw new Error('k must be an integer from 1 to len(nums).')
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_LIMIT} numbers for a readable trace. The algorithm itself has no such limit.`)
  }
  return { nums: [...nums], k }
}

export function buildTrace({ nums, k }) {
  const heap = []
  const frames = []
  const emit = fields => frames.push({ k, heap: [...heap], i: -1, value: null, cursor: null, removed: null, ...fields })

  emit({ phase: 'init', activeLine: 2, message: `Start with an empty min-heap that keeps at most k = ${k} values.` })

  nums.forEach((value, i) => {
    heap.push(value)
    let cursor = heap.length - 1
    emit({ phase: 'push', activeLine: 4, i, value, cursor, message: `Push ${value} at heap position ${cursor}.` })
    while (cursor > 0) {
      const parent = (cursor - 1) >> 1
      if (heap[parent] <= heap[cursor]) break
      ;[heap[parent], heap[cursor]] = [heap[cursor], heap[parent]]
      cursor = parent
      emit({ phase: 'siftUp', activeLine: 4, i, value, cursor, message: `${value} is smaller than its parent, so it moves up to position ${cursor}.` })
    }

    if (heap.length > k) {
      const removed = heap[0]
      emit({ phase: 'pop', activeLine: 6, i, value, cursor: 0, removed,
        message: `Heap size ${heap.length} > k = ${k}: remove the root minimum ${removed}.` })
      const last = heap.pop()
      if (heap.length > 0) {
        heap[0] = last
        cursor = 0
        emit({ phase: 'siftDown', activeLine: 6, i, value, cursor, removed,
          message: `Move ${last} to the root and sift it down.` })
        for (;;) {
          const left = 2 * cursor + 1
          const right = left + 1
          let smallest = cursor
          if (left < heap.length && heap[left] < heap[smallest]) smallest = left
          if (right < heap.length && heap[right] < heap[smallest]) smallest = right
          if (smallest === cursor) break
          ;[heap[smallest], heap[cursor]] = [heap[cursor], heap[smallest]]
          cursor = smallest
          emit({ phase: 'siftDown', activeLine: 6, i, value, cursor, removed,
            message: `Swap ${last} down to position ${cursor}; the smaller child moves up.` })
        }
      }
    } else {
      emit({ phase: 'keep', activeLine: 5, i, value, cursor: null,
        message: `Heap size ${heap.length} ≤ k = ${k}: keep ${value}.` })
    }
  })

  const result = heap[0]
  emit({ phase: 'done', activeLine: 7, message: `The root ${result} is the kth largest value.` })
  return { input: { nums, k }, result, frames }
}

export const code = [
  'FUNCTION findKthLargest(nums, k)',
  '  heap ← empty min-heap',
  '  FOR EACH x IN nums',
  '    PUSH x INTO heap and sift it up',
  '    IF size(heap) > k THEN',
  '      POP the minimum and sift the last item down',
  '  RETURN heap[0]',
]

export const python = `import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8 }
