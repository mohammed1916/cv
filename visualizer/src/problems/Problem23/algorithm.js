// Merge k sorted lists with a min-heap that holds one entry per non-empty list: that list's
// current head. Repeatedly pop the smallest entry, append its node to the output, and push the
// next node from the same list. The heap is a real array-based binary heap, and every frame
// shows it in array order.

export const phases = [
  { id: 'init', label: 'Empty heap', description: 'Start with an empty min-heap and an output that begins at a dummy node.' },
  { id: 'seed', label: 'Seed heads', description: 'Each non-empty list contributes its first node to the heap. Empty lists contribute nothing.' },
  { id: 'pop', label: 'Pop minimum', description: 'Remove the smallest entry. Ties on value are broken by list index.' },
  { id: 'append', label: 'Append node', description: 'Link the popped node after the tail of the output.' },
  { id: 'push_next', label: 'Push next', description: 'The popped list still has a node, so its next node enters the heap.' },
  { id: 'list_end', label: 'List finished', description: 'The popped list has no more nodes, so nothing from it enters the heap.' },
  { id: 'done', label: 'Return', description: 'The heap is empty and every node has been output in order.' },
]

// Official constraints: at most 10^4 lists, each list sorted and at most 500 values, at most
// 10^4 values in total, and values are integers from -10^4 to 10^4.
// Visual limits (not official constraints): at most 12 lists and 200 values in total, so that
// every frame's snapshot of the heap and the lists stays small enough to read.
export const VISUAL_LIST_LIMIT = 12
export const VISUAL_VALUE_LIMIT = 200

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of arrays, such as [[1,4],[2,3]].')
  }
  if (!Array.isArray(parsed)) throw new Error('Input must be a list of lists.')
  if (parsed.length > 10000) throw new Error('The official limit is 10^4 lists.')
  let total = 0
  const lists = parsed.map(list => {
    if (!Array.isArray(list)) throw new Error('Each list must be an array.')
    if (list.length > 500) throw new Error('Each list has at most 500 values.')
    if (!list.every(value => Number.isInteger(value) && value >= -10000 && value <= 10000)) {
      throw new Error('Values must be integers from -10000 to 10000.')
    }
    for (let k = 1; k < list.length; k++) {
      if (list[k] < list[k - 1]) throw new Error('Each list must be sorted in non-decreasing order.')
    }
    total += list.length
    return list
  })
  if (total > 10000) throw new Error('The official limit is 10^4 values in total.')
  if (lists.length > VISUAL_LIST_LIMIT) {
    throw new Error(`Visual limit: the trace draws at most ${VISUAL_LIST_LIMIT} lists. The solver itself accepts up to 10^4.`)
  }
  if (total > VISUAL_VALUE_LIMIT) {
    throw new Error(`Visual limit: the trace shows at most ${VISUAL_VALUE_LIMIT} values in total. The solver itself accepts up to 10^4.`)
  }
  return lists
}

// Heap order: by value, then by list index. Each list has at most one entry in the heap, so the
// order is total and the node itself never needs comparing.
function less(a, b) {
  return a.val < b.val || (a.val === b.val && a.list < b.list)
}

function heapPush(heap, item) {
  heap.push(item)
  let index = heap.length - 1
  while (index > 0) {
    const parent = (index - 1) >> 1
    if (!less(heap[index], heap[parent])) break
    ;[heap[index], heap[parent]] = [heap[parent], heap[index]]
    index = parent
  }
}

function heapPop(heap) {
  const top = heap[0]
  const last = heap.pop()
  if (heap.length > 0) {
    heap[0] = last
    let index = 0
    for (;;) {
      const left = 2 * index + 1
      const right = left + 1
      let smallest = index
      if (left < heap.length && less(heap[left], heap[smallest])) smallest = left
      if (right < heap.length && less(heap[right], heap[smallest])) smallest = right
      if (smallest === index) break
      ;[heap[index], heap[smallest]] = [heap[smallest], heap[index]]
      index = smallest
    }
  }
  return top
}

export function buildTrace(lists) {
  const frames = []
  const heap = []
  const merged = []
  const taken = lists.map(() => 0)
  const push = fields => frames.push({
    lists: lists.map(list => [...list]),
    heap: heap.map(entry => ({ ...entry })),
    merged: [...merged],
    taken: [...taken],
    popped: null,
    pushed: null,
    why: '',
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: 'The heap must order heads by value, so we start with it empty.', message: 'Start with an empty min-heap, keyed by value and then list index.' })
  lists.forEach((list, index) => {
    if (list.length === 0) {
      push({
        phase: 'seed', activeLine: 4, why: `List ${index} has no values, so there is no head to offer and it is skipped.`,
        compare: { left: { label: `Length of list ${index}`, value: 0 }, right: { label: 'Empty', value: 0 }, op: '=', verdict: 'Empty, so it adds nothing.' },
        message: `List ${index} is empty, so it adds nothing to the heap.`,
      })
      return
    }
    const entry = { val: list[0], list: index, pos: 0 }
    heapPush(heap, entry)
    push({
      phase: 'seed', activeLine: 4, pushed: entry, why: `List ${index} offers its first value ${list[0]}, so the heap can compare it with the other heads.`,
      compare: { left: { label: `Length of list ${index}`, value: list.length }, right: { label: 'Empty', value: 0 }, op: '>', verdict: 'Has values, so its head joins the heap.' },
      message: `List ${index} contributes its head ${list[0]} to the heap.`,
    })
  })
  push({ phase: 'init', activeLine: 5, why: 'A dummy node gives the output a fixed starting point, so no special case is needed for the first node.', message: 'Create the dummy node; tail starts on it. The output is empty.' })

  while (heap.length > 0) {
    const top = heapPop(heap)
    taken[top.list] = top.pos + 1
    push({ phase: 'pop', activeLine: 7, popped: top, why: `${top.val} from list ${top.list} is the smallest head in the heap, so it is the next value in sorted order.`, message: `Pop ${top.val} from list ${top.list}, the smallest head.` })
    merged.push(top.val)
    push({ phase: 'append', activeLine: 8, popped: top, why: `${top.val} is the next value of the merged output, so it is linked after the current tail.`, message: `Link ${top.val} after the tail. The output now has ${merged.length} node${merged.length === 1 ? '' : 's'}.` })
    if (top.pos + 1 < lists[top.list].length) {
      const entry = { val: lists[top.list][top.pos + 1], list: top.list, pos: top.pos + 1 }
      heapPush(heap, entry)
      push({
        phase: 'push_next', activeLine: 9, popped: top, pushed: entry, why: `List ${top.list} still has ${lists[top.list].length - top.pos - 1} value${lists[top.list].length - top.pos - 1 === 1 ? '' : 's'} after ${top.val}, so ${entry.val} becomes its new head.`,
        compare: { left: { label: 'Next index', value: top.pos + 1 }, right: { label: `Length of list ${top.list}`, value: lists[top.list].length }, op: '<', verdict: 'Still has values, so push the next one.' },
        message: `List ${top.list} has more values, so push its next value ${entry.val}.`,
      })
    } else {
      push({
        phase: 'list_end', activeLine: 9, popped: top, why: `${top.val} was the last value of list ${top.list}, so that list has no new head to add.`,
        compare: { left: { label: 'Next index', value: top.pos + 1 }, right: { label: `Length of list ${top.list}`, value: lists[top.list].length }, op: '>=', verdict: 'Finished, so nothing is pushed.' },
        message: `List ${top.list} is finished, so nothing is pushed from it.`,
      })
    }
  }

  push({ phase: 'done', activeLine: 10, why: `The heap is empty after ${merged.length} links, so every value is in the output in order.`, message: `Return the output: [${merged.join(', ')}].` })
  return { input: lists, result: [...merged], frames }
}

export const code = [
  'FUNCTION mergeKLists(lists)',
  '  heap ← empty min-heap keyed by (value, list index)',
  '  FOR EACH list i IN lists',
  '    IF list i is not empty THEN push (head value, i, head node)',
  '  dummy ← new node; tail ← dummy',
  '  WHILE heap is not empty',
  '    pop the smallest entry (value, i, node)',
  '    tail.next ← node; tail ← node',
  '    IF node.next exists THEN push (node.next.val, i, node.next)',
  '  RETURN dummy.next',
]

export const python = `import heapq

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_k_lists(lists):
    heap = []
    for i, head in enumerate(lists):
        if head:
            heapq.heappush(heap, (head.val, i, head))
    dummy = ListNode()
    tail = dummy
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 8, 2: 9, 3: 10, 4: 12, 5: 13, 6: 15, 7: 16, 8: 17, 9: 20, 10: 21 }
