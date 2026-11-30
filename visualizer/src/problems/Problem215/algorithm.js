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

  emit({ phase: 'init', activeLine: 2, why: `We read each number, push it into the heap and repeat until every number has been read. Here the heap is empty and may keep at most k = ${k} values.`, compare: null, message: `Start with an empty min-heap that keeps at most k = ${k} values.` })

  nums.forEach((value, i) => {
    heap.push(value)
    let cursor = heap.length - 1
    emit({ phase: 'push', activeLine: 4, i, value, cursor, why: `Number ${i + 1} is ${value}. It joins the heap at the end, position ${cursor}, and then must be checked against its parent.`, compare: null, message: `Push ${value} at heap position ${cursor}.` })
    while (cursor > 0) {
      const parent = (cursor - 1) >> 1
      const parentValue = heap[parent]
      if (parentValue <= heap[cursor]) {
        emit({ phase: 'siftUp', activeLine: 4, i, value, cursor, why: `The parent ${parentValue} is not larger than ${value}, so the heap order already holds and ${value} stays here.`,
          compare: { left: { label: 'Parent', value: parentValue }, right: { label: 'New value', value }, op: '<=', verdict: 'Parent is not larger, so the value stays.' },
          message: `${value} is not smaller than its parent ${parentValue}, so it stays.` })
        break
      }
      ;[heap[parent], heap[cursor]] = [heap[cursor], heap[parent]]
      cursor = parent
      emit({ phase: 'siftUp', activeLine: 4, i, value, cursor, why: `The parent ${parentValue} is larger than ${value}. The min-heap needs the smaller value above, so they swap.`,
        compare: { left: { label: 'Parent', value: parentValue }, right: { label: 'New value', value }, op: '>', verdict: 'Parent is larger, so the value moves up.' },
        message: `${value} is smaller than its parent, so it moves up to position ${cursor}.` })
    }

    if (heap.length > k) {
      const removed = heap[0]
      emit({ phase: 'pop', activeLine: 6, i, value, cursor: 0, removed,
        why: `The heap now holds ${heap.length} values, one more than k = ${k}. The smallest value ${removed} is at the root, so it is removed: it cannot be among the k largest.`,
        compare: { left: { label: 'Heap size', value: heap.length }, right: { label: 'k', value: k }, op: '>', verdict: 'Too many values, so the root goes.' },
        message: `Heap size ${heap.length} > k = ${k}: remove the root minimum ${removed}.` })
      const last = heap.pop()
      if (heap.length > 0) {
        heap[0] = last
        cursor = 0
        emit({ phase: 'siftDown', activeLine: 6, i, value, cursor, removed, why: `The last value ${last} fills the empty root so the heap stays complete. It must sink to its place.`, compare: null,
          message: `Move ${last} to the root and sift it down.` })
        for (;;) {
          const left = 2 * cursor + 1
          const right = left + 1
          let smallest = cursor
          if (left < heap.length && heap[left] < heap[smallest]) smallest = left
          if (right < heap.length && heap[right] < heap[smallest]) smallest = right
          if (smallest === cursor) {
            const childValue = [left, right].filter(c => c < heap.length).map(c => heap[c])
            emit({ phase: 'siftDown', activeLine: 6, i, value, cursor, removed,
              why: `Position ${cursor} holds ${last}, and its children (if any) are not smaller. The heap order holds, so the value stops here.`,
              compare: childValue.length ? { left: { label: 'Smallest child', value: Math.min(...childValue) }, right: { label: 'Moving value', value: last }, op: '>=', verdict: 'No child is smaller, so it stops.' } : null,
              message: `${last} stays at position ${cursor}.` })
            break
          }
          const childValue = heap[smallest]
          ;[heap[smallest], heap[cursor]] = [heap[cursor], heap[smallest]]
          cursor = smallest
          emit({ phase: 'siftDown', activeLine: 6, i, value, cursor, removed,
            why: `The smaller child ${childValue} is smaller than ${last}, so ${childValue} moves up and ${last} sinks.`,
            compare: { left: { label: 'Smaller child', value: childValue }, right: { label: 'Moving value', value: last }, op: '<', verdict: 'Child is smaller, so they swap.' },
            message: `Swap ${last} down to position ${cursor}; the smaller child moves up.` })
        }
      }
    } else {
      emit({ phase: 'keep', activeLine: 5, i, value, cursor: null,
        why: `The heap holds ${heap.length} value${heap.length === 1 ? '' : 's'}, which is not more than k = ${k}. Nothing is removed, and ${value} stays.`,
        compare: { left: { label: 'Heap size', value: heap.length }, right: { label: 'k', value: k }, op: '<=', verdict: 'Within the limit, so nothing is removed.' },
        message: `Heap size ${heap.length} ≤ k = ${k}: keep ${value}.` })
    }
  })

  const result = heap[0]
  emit({ phase: 'done', activeLine: 7, why: `The loop stops here because every number has been read. The root ${result} is the smallest of the k largest values, so it is the kth largest.`, compare: null, message: `The root ${result} is the kth largest value.` })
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
