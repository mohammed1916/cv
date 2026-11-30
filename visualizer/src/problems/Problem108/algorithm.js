import { parseSortedList, buildSortedTreeStory } from '../../components/shared/sortedTreeTrace.js';
export function buildSortedArrayStory(text) {
  const values = parseSortedList(text);
  if(values.some((v,i)=>i>0&&v===values[i-1]))throw new Error('Use strictly increasing array values.');
  return {values,...buildSortedTreeStory(values,'array')};
}

// ---- Convert Sorted Array to Binary Search Tree (statement-sourced; see scratch statements/108.md) ----
export function parseInput(text) {
  let nums = text
  if (typeof nums === 'string') {
    try { nums = JSON.parse(nums) } catch { throw new Error('Use a JSON array of sorted integers, such as [-10,-3,0,5,9].') }
  }
  if (nums && typeof nums === 'object' && !Array.isArray(nums) && 'nums' in nums) nums = nums.nums
  if (!Array.isArray(nums) || nums.length < 1 || nums.length > 15) throw new Error('Use a sorted array of 1 to 15 integers.')
  if (nums.some(v => !Number.isInteger(v) || Math.abs(v) > 10000)) throw new Error('Values are integers from -10000 to 10000.')
  if (nums.some((v, i) => i > 0 && v <= nums[i - 1])) throw new Error('The values must be strictly increasing.')
  return nums
}

// Half-open intervals [lo, hi) with the canonical lower midpoint (the same root choice as the code and Python).
// Frames and nodes use the shape SortedTreeStory reads.
function buildIntervalStory(values) {
  const nodes = []
  const frames = []
  // Each frame's `why` is built from that frame's own interval and values.
  const emit = (phase, activeLine, message, extra = {}) => {
    frames.push({ phase, activeLine, message, copied: values.length, lo: 0, hi: values.length, why: null, compare: null, ...extra })
    return frames.length - 1
  }
  emit('init', 9, 'Use the sorted array directly. Choose a midpoint for each interval.', {
    why: `We pick a midpoint, make it a node, and repeat on each side until every interval is empty. The ${values.length} values are already sorted, so an index range is enough.`,
  })
  function build(lo, hi, parent = null, side = null, depth = 0) {
    if (lo === hi) {
      emit('return', 3, 'Empty interval: attach no child.', { lo, hi, parent, side,
        why: `The loop stops here because the interval [${lo}, ${hi}) holds no values, so no node is created and the call returns nothing.`,
        compare: { left: { label: 'lo', value: lo }, right: { label: 'hi', value: hi }, op: '>=', verdict: 'lo is not below hi, so the interval is empty and the call returns.' } })
      return null
    }
    const mid = lo + Math.floor((hi - lo - 1) / 2)
    const leftCount = mid - lo, rightCount = hi - mid - 1
    emit('compare', 4, `Choose index ${mid}. Left has ${leftCount} values; right has ${rightCount}.`, { lo, hi, mid, parent, side,
      why: `The interval [${lo}, ${hi}) has ${hi - lo} values. The lower midpoint is index ${mid}, which leaves ${leftCount} values on the left and ${rightCount} on the right.`,
      compare: { left: { label: 'Size difference', value: Math.abs(leftCount - rightCount) }, right: { label: 'Limit', value: 1 }, op: '<=', verdict: 'The sides differ by at most one, so the tree stays balanced.' } })
    const node = { id: mid, val: values[mid], depth, parent, left: null, right: null }
    node.createdAt = emit('update', 5, `Create node #${mid}${parent === null ? ' as the root' : ` as the ${side} child of #${parent}`}.`, { lo, hi, mid, parent, side,
      why: `Value ${values[mid]} at index ${mid} becomes node #${mid}${parent === null ? ', the root, because it is the middle of the whole array' : `, the ${side} child of #${parent}`}.` })
    nodes.push(node)
    emit('visit', 6, 'Build the left interval; these values precede the root in sorted order.', { lo, hi: mid, mid, parent: mid, side: 'left',
      why: `The values in [${lo}, ${mid}) all come before ${values[mid]} in sorted order, so they form the left subtree of #${mid}.` })
    node.left = build(lo, mid, mid, 'left', depth + 1)
    emit('visit', 7, 'Build the right interval; these values follow the root in sorted order.', { lo: mid + 1, hi, mid, parent: mid, side: 'right',
      why: `The values in [${mid + 1}, ${hi}) all come after ${values[mid]} in sorted order, so they form the right subtree of #${mid}.` })
    node.right = build(mid + 1, hi, mid, 'right', depth + 1)
    node.height = 1 + Math.max(node.left?.height ?? 0, node.right?.height ?? 0)
    node.returnedAt = emit('return', 8, `Subtree #${mid} is complete: child heights ${node.left?.height ?? 0} and ${node.right?.height ?? 0}. Return it to the parent.`, { lo, hi, mid,
      why: `Both halves of #${mid} are built, with child heights ${node.left?.height ?? 0} and ${node.right?.height ?? 0}. The subtree goes back to its parent, and the recursion backtracks one level.` })
    return node
  }
  const root = build(0, values.length)
  emit('done', 9, values.length ? 'Complete: inorder traversal reproduces the input, and every subtree has balanced heights.' : 'Empty array produces an empty tree.', {
    why: values.length ? `Every interval is built. Reading the tree in order gives back all ${values.length} values in their original order.` : 'The array is empty, so there are no intervals to build and the tree is empty.',
  })
  return { root, nodes, frames }
}

// Each frame keeps its index (for the tree scene) and gets the pseudocode line it performs.
const PSEUDO_LINE_FOR_LEGACY = { 9: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10 }

export function buildTrace(input) {
  const nums = parseInput(input)
  const story = buildIntervalStory(nums)
  const frames = story.frames.map((frame, index) => ({
    ...frame,
    index,
    legacyLine: frame.activeLine,
    activeLine: frame.phase === 'done' ? 10 : PSEUDO_LINE_FOR_LEGACY[frame.activeLine],
    explanation: frame.message,
  }))
  return { input: nums, story: { ...story, values: nums }, result: levelOrderValues(story.root), frames }
}

// The shared tree nodes store their value in `val`.
function levelOrderValues(root) {
  const out = []
  const queue = [root]
  for (let i = 0; i < queue.length; i++) {
    const node = queue[i]
    if (!node) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

export const code = `sorted array to bst (nums):
  return build(0, the length of nums)

build(lo, hi):
  if lo is at least hi then return empty
  set mid = lo + floor((hi - lo - 1) / 2)
  create a node with value nums[mid]
  node.left = build(lo, mid)
  node.right = build(mid + 1, hi)
  return root node`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def sorted_array_to_bst(nums):
    def build(lo, hi):
        if lo >= hi:
            return None
        mid = lo + (hi - lo - 1) // 2
        return (nums[mid], build(lo, mid), build(mid + 1, hi))
    root = build(0, len(nums))
    out = []
    queue = [root]
    for node in queue:
        if node is None:
            out.append(None)
            continue
        out.append(node[0])
        queue.append(node[1])
        queue.append(node[2])
    while out and out[-1] is None:
        out.pop()
    return out
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 7,
  5: 3,
  6: 5,
  7: 6,
  8: 6,
  9: 6,
  10: 6,
}
