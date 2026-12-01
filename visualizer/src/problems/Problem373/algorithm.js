// Min-heap over the frontier of each nums1 row. Each row's next candidate is nums2[j] for its current j.

export const phases = [
  { id: 'init', label: 'Start', description: 'Check that both arrays have elements, then prepare the heap.' },
  { id: 'seed', label: 'Seed row', description: 'Push the first pair (row i, column 0) of each nums1 row, up to k rows.' },
  { id: 'heapify', label: 'Heapify', description: 'Arrange the seeded candidates into heap order.' },
  { id: 'pop', label: 'Pop smallest', description: 'Remove the candidate with the smallest sum (ties by row, then column).' },
  { id: 'emit', label: 'Emit pair', description: 'Append the popped pair to the result.' },
  { id: 'push', label: 'Advance row', description: 'Push the same row\'s next column, if one exists.' },
  { id: 'done', label: 'Complete', description: 'Return the pairs collected so far.' },
]

// Input text: "nums1 ; nums2 ; k", e.g. "1,7,11 ; 2,4,6 ; 3".
// Official constraints (checked against the local statement copy): 1 <= lengths <= 10^5,
// values in [-10^9, 10^9], both arrays sorted non-decreasing, 1 <= k <= 10^4.
// The statement's k <= nums1.length * nums2.length is not enforced: the algorithm returns
// every pair when fewer than k exist, and an authored boundary preset relies on that.
const MAX_LENGTH = 100000
const MAX_VALUE = 1000000000
const MAX_K = 10000

function parseArray(text, label) {
  const tokens = String(text ?? '').replace(/[[\]]/g, ' ').split(/[\s,]+/).filter(Boolean)
  if (tokens.length === 0) throw new Error(`${label} must have at least one element.`)
  if (tokens.length > MAX_LENGTH) throw new Error(`${label} has at most 10^5 elements.`)
  const values = tokens.map(token => {
    if (!/^-?\d+$/.test(token)) throw new Error(`"${token}" in ${label} is not an integer.`)
    const value = Number(token)
    if (Math.abs(value) > MAX_VALUE) throw new Error(`Values in ${label} must be between -10^9 and 10^9.`)
    return value
  })
  for (let index = 1; index < values.length; index++) {
    if (values[index] < values[index - 1]) throw new Error(`${label} must be sorted in non-decreasing order.`)
  }
  return values
}

export function parseInput(text) {
  const parts = String(text ?? '').split(';')
  if (parts.length !== 3) throw new Error('Enter nums1, nums2 and k separated by semicolons, for example "1,7,11 ; 2,4,6 ; 3".')
  const nums1 = parseArray(parts[0], 'nums1')
  const nums2 = parseArray(parts[1], 'nums2')
  const kText = parts[2].trim()
  if (!/^\d+$/.test(kText)) throw new Error('k must be a positive integer.')
  const k = Number(kText)
  if (k < 1 || k > MAX_K) throw new Error('k must be between 1 and 10^4.')
  return { nums1, nums2, k }
}

const byCandidate = (a, b) => a.sum - b.sum || a.i - b.i || a.j - b.j

// Returns {input, result, frames}. Frames are full snapshots: heap, result and emitted are copies.
export function buildTrace({ nums1, nums2, k }) {
  const frames = []
  const result = []
  const emitted = []
  let heap = []

  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: '',
    compare: null,
    k,
    heap: [...heap].sort(byCandidate).map(entry => ({ ...entry })),
    result: result.map(pair => [...pair]),
    emitted: emitted.map(pair => [...pair]),
    highlightI: null,
    highlightJ: null,
    popped: null,
    finished: false,
    ...extra,
  })

  if (nums1.length === 0 || nums2.length === 0) {
    snap('init', 2, 'One array is empty, so there are no pairs.', {
      why: 'We do this step and repeat it, taking the smallest pair each time, until k pairs are found or no candidates remain. Here one array is empty, so no pair can be formed at all.',
    })
    snap('done', 10, 'Done: 0 pairs.', {
      finished: true,
      why: 'The loop stops here before it starts, because one array is empty and there is no pair to take. The answer is an empty list.',
    })
    return { input: { nums1: [...nums1], nums2: [...nums2], k }, result: [], frames }
  }

  snap('init', 2, `nums1=[${nums1}], nums2=[${nums2}], k=${k}. Each nums1 row starts at its smallest partner, nums2[0].`, {
    why: `We do this step and repeat it, taking the smallest remaining pair each time, until ${k} pairs are found or no candidates remain. Every nums1 row starts at column 0, because nums2 is sorted and nums2[0] is the smallest partner for each row.`,
  })

  const seedCount = Math.min(k, nums1.length)
  for (let i = 0; i < seedCount; i++) {
    heap.push({ sum: nums1[i] + nums2[0], i, j: 0 })
    snap('seed', 3, `Seed row ${i}: nums1[${i}] + nums2[0] = ${nums1[i]} + ${nums2[0]} = ${nums1[i] + nums2[0]}.`, {
      highlightI: i,
      highlightJ: 0,
      why: `Seed row ${i} with its smallest pair, nums1[${i}] + nums2[0] = ${nums1[i] + nums2[0]}. Each row enters the heap once, so the heap can compare the row fronts against each other.`,
    })
  }
  snap('heapify', 4, `Heap holds ${heap.length} candidate(s).`, {
    why: `The heap holds ${heap.length} candidate${heap.length === 1 ? '' : 's'}, one per seeded row. Heap order puts the smallest sum on top, so the next pop is the smallest pair among these rows.`,
  })

  while (heap.length > 0 && result.length < k) {
    heap.sort(byCandidate)
    const top = heap.shift()
    const next = heap[0]
    snap('pop', 7, `Pop smallest sum ${top.sum} at row ${top.i}, column ${top.j}.`, {
      highlightI: top.i,
      highlightJ: top.j,
      popped: { ...top },
      why: `Pop the smallest candidate, sum ${top.sum} at row ${top.i}, column ${top.j}. Every pair not yet in the heap is at least as large, because each row only moves forward through the sorted nums2.`,
      compare: next
        ? { left: { label: 'Popped sum', value: top.sum }, right: { label: 'Next in heap', value: next.sum }, op: '<=', verdict: 'The popped sum is no larger than the next candidate, so it is the correct next pair.' }
        : null,
    })

    result.push([nums1[top.i], nums2[top.j]])
    emitted.push([top.i, top.j])
    snap('emit', 8, `Emit pair #${result.length}: [${nums1[top.i]}, ${nums2[top.j]}].`, {
      highlightI: top.i,
      highlightJ: top.j,
      popped: { ...top },
      why: `Pair #${result.length} is [${nums1[top.i]}, ${nums2[top.j]}]. ${result.length >= k ? `That is pair ${k} of ${k}, so the loop has enough pairs.` : `${k - result.length} more pair${k - result.length === 1 ? ' is' : 's are'} still needed.`}`,
    })

    if (result.length >= k) break

    if (top.j + 1 < nums2.length) {
      const nextJ = top.j + 1
      heap.push({ sum: nums1[top.i] + nums2[nextJ], i: top.i, j: nextJ })
      snap('push', 9, `Advance row ${top.i}: push nums1[${top.i}] + nums2[${nextJ}] = ${nums1[top.i] + nums2[nextJ]}.`, {
        highlightI: top.i,
        highlightJ: nextJ,
        popped: { ...top },
        why: `Row ${top.i} moves one column right: the next pair nums1[${top.i}] + nums2[${nextJ}] = ${nums1[top.i] + nums2[nextJ]} joins the heap. Only this row advances, so no pair is queued twice.`,
      })
    } else {
      snap('push', 9, `Row ${top.i} has no column ${top.j + 1}, so nothing is pushed.`, {
        highlightI: top.i,
        popped: { ...top },
        why: `Row ${top.i} is already at the last column of nums2, so it has no next pair to queue.`,
      })
    }
  }

  const stoppedByK = result.length >= k
  snap('done', 10, `Done: ${result.length} pair(s) returned.`, {
    finished: true,
    why: stoppedByK
      ? `The loop stops here because ${k} pairs have been emitted. The heap still holds candidates, but none of them is needed.`
      : 'The loop stops here because the heap is empty: every row has been used up, so there are no more pairs to take.',
  })
  return { input: { nums1: [...nums1], nums2: [...nums2], k }, result: result.map(pair => [...pair]), frames }
}

export const code = [
  'FUNCTION kSmallestPairs(nums1, nums2, k)',
  '  IF nums1 or nums2 is empty THEN RETURN []',
  '  heap ← (nums1[i] + nums2[0], i, 0) for i in 0 .. min(k, len(nums1)) - 1',
  '  heapify(heap)',
  '  result ← empty list',
  '  WHILE heap is not empty AND length(result) < k',
  '    pop (sum, i, j) with the smallest sum from heap',
  '    APPEND [nums1[i], nums2[j]] TO result',
  '    IF j + 1 < length(nums2) THEN push (nums1[i] + nums2[j + 1], i, j + 1)',
  '  RETURN result',
]

export const python = `import heapq

def k_smallest_pairs(nums1, nums2, k):
    if not nums1 or not nums2: return []
    heap = [(nums1[i] + nums2[0], i, 0) for i in range(min(k, len(nums1)))]
    heapq.heapify(heap)
    result = []
    while heap and len(result) < k:
        s, i, j = heapq.heappop(heap)
        result.append([nums1[i], nums2[j]])
        if j + 1 < len(nums2):
            heapq.heappush(heap, (nums1[i] + nums2[j + 1], i, j + 1))
    return result`

// Pseudocode line -> Python line (Python line 1 is the import; the function starts on line 3).
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 13 }
