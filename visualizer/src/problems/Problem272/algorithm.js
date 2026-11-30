// k closest values in a BST: collect the stored values in sorted order (in-order walk), find the
// split around the target, then take the closer side one value at a time. This version uses O(n) space;
// it does not implement the O(h + k) follow-up.
// Input is [levelOrderValues, target, k]. Slot i has children 2i+1 and 2i+2; null means no node there.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the tree, the target and k.' },
  { id: 'visit', label: 'In-order walk', description: 'Visit left subtree, node, right subtree, so the values come out sorted.' },
  { id: 'locate', label: 'Find split', description: 'Find the largest value not above the target; the next value to its right starts above it.' },
  { id: 'pick', label: 'Pick closer', description: 'Take whichever side is closer to the target. Ties take the smaller value.' },
  { id: 'done', label: 'Complete', description: 'Return the k chosen values.' },
]

// Accepts a three-item JSON array: level-order tree, target and k.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON: [level-order values with null for gaps, target, k].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 3) throw new Error('Enter JSON: [level-order values with null for gaps, target, k].')
  const [values, target, k] = parsed
  if (!Array.isArray(values) || values.length === 0) throw new Error('The tree needs at least a root value.')
  if (values[0] === null) throw new Error('The root slot cannot be null.')
  if (typeof target !== 'number' || !Number.isFinite(target)) throw new Error('The target must be a finite number.')
  let count = 0
  values.forEach((value, index) => {
    if (value === null) return
    if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`Slot ${index} must be a finite number or null.`)
    if (index > 0 && values[Math.floor((index - 1) / 2)] === null) throw new Error(`Slot ${index} has a value, but its parent slot is empty.`)
    count += 1
  })
  if (!Number.isInteger(k) || k < 1 || k > count) throw new Error(`k must be a whole number from 1 to ${count}, the number of nodes.`)
  const ordered = (index, low, high) => {
    if (index >= values.length || values[index] === null) return true
    const value = values[index]
    if (value < low || value > high) return false
    return ordered(2 * index + 1, low, value) && ordered(2 * index + 2, value, high)
  }
  if (!ordered(0, -Infinity, Infinity)) throw new Error('The values must form a binary search tree.')
  return { values: [...values], target, k }
}

// Frames keep counts instead of copying arrays: `collected` values are in the in-order prefix,
// `picked` values are in the result prefix. The scene reads the prefixes from the run.
export function buildTrace({ values, target, k }) {
  const order = []
  const sorted = []
  const frames = []
  let lo = -1
  let hi = 0
  let picked = 0
  const push = fields => frames.push({ collected: sorted.length, lo, hi, picked, ...fields })

  push({ phase: 'init', current: null, activeLine: 1, compare: null,
    why: `We do this step and repeat it until we have ${k} values closest to ${target}. First read the tree, the target and k.`,
    message: `Find the ${k} stored values closest to ${target}.` })

  const walk = index => {
    if (index >= values.length || values[index] === null) return
    walk(2 * index + 1)
    order.push(index)
    sorted.push(values[index])
    push({ phase: 'visit', current: index, activeLine: 2, compare: null,
      why: `The in-order walk goes left, then the node, then right. ${values[index]} is next in sorted order, so it is the ${sorted.length}${sorted.length === 1 ? 'st' : sorted.length === 2 ? 'nd' : sorted.length === 3 ? 'rd' : 'th'} value collected.`,
      message: `Visit ${values[index]} in order; ${sorted.length} value(s) collected.` })
    walk(2 * index + 2)
  }
  walk(0)

  const n = sorted.length
  for (let i = 0; i < n; i++) if (sorted[i] <= target) lo = i
  hi = lo + 1
  push({
    phase: 'locate', current: null, activeLine: 3,
    why: lo >= 0
      ? `The sorted values are scanned for the last one not above ${target}. ${sorted[lo]} is that value, so the closer candidates sit on either side of this split.`
      : `No stored value is at or below ${target}, so the split is before the first value and only the right side can supply picks.`,
    compare: lo >= 0 ? { left: { label: 'Largest value not above target', value: sorted[lo] }, right: { label: 'Target', value: target }, op: '<=', verdict: 'This value is the left edge of the split.' } : null,
    message: lo >= 0 ? `${sorted[lo]} is the largest value not above ${target}.` : `Every value is above ${target}; only the right side exists.`,
  })

  const result = []
  while (result.length < k) {
    const useLeft = lo >= 0 && (hi === n || Math.abs(sorted[lo] - target) <= Math.abs(sorted[hi] - target))
    const leftDistance = lo >= 0 ? Math.abs(sorted[lo] - target) : null
    const rightDistance = hi < n ? Math.abs(sorted[hi] - target) : null
    if (useLeft) {
      const value = sorted[lo]
      result.push(value)
      lo -= 1
      picked = result.length
      push({ phase: 'pick', current: null, activeLine: 8,
        why: rightDistance === null
          ? `No value remains on the right, so ${value} is taken from the left. Each pick moves the chosen side one value further out.`
          : `The left candidate ${value} is at distance ${leftDistance}, and the right candidate is at distance ${rightDistance}. The closer one is taken, and a tie goes to the left (the smaller value).`,
        compare: rightDistance === null ? null : { left: { label: 'Left distance', value: leftDistance }, right: { label: 'Right distance', value: rightDistance }, op: '<=', verdict: 'Left is at least as close, so take the left value.' },
        message: `Take ${value} from the left (distance ${Math.abs(value - target)}). Chosen ${picked} of ${k}.` })
    } else {
      const value = sorted[hi]
      result.push(value)
      hi += 1
      picked = result.length
      push({ phase: 'pick', current: null, activeLine: 10,
        why: leftDistance === null
          ? `No value remains on the left, so ${value} is taken from the right. The right side keeps moving outward.`
          : `The right candidate ${value} is closer, since the left distance ${leftDistance} is larger than the right distance ${rightDistance}. Take it and move the right pointer outward.`,
        compare: leftDistance === null ? null : { left: { label: 'Left distance', value: leftDistance }, right: { label: 'Right distance', value: rightDistance }, op: '>', verdict: 'The left candidate is farther, so take the right value.' },
        message: `Take ${value} from the right (distance ${Math.abs(value - target)}). Chosen ${picked} of ${k}.` })
    }
  }

  push({ phase: 'done', current: null, activeLine: 11, compare: null,
    why: `The loop stops here because ${result.length} of ${k} values are chosen. The chosen values are the answer.`,
    message: `Return ${result.join(', ')}.` })
  return { input: { values, target, k }, result, order, sorted, frames }
}

export const code = [
  'FUNCTION closestKValues(root, target, k)',
  '  sorted ← in-order values of root',
  '  lo ← last index with sorted[lo] ≤ target (or −1)',
  '  hi ← lo + 1',
  '  result ← empty list',
  '  WHILE length(result) < k',
  '    IF lo ≥ 0 AND (hi = n OR |sorted[lo] − target| ≤ |sorted[hi] − target|) THEN',
  '      APPEND sorted[lo] TO result; lo ← lo − 1',
  '    ELSE',
  '      APPEND sorted[hi] TO result; hi ← hi + 1',
  '  RETURN result',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def closest_k_values(root, target, k):
    sorted_values = []
    def inorder(node):
        if node is None:
            return
        inorder(node.left)
        sorted_values.append(node.val)
        inorder(node.right)
    inorder(root)
    n = len(sorted_values)
    lo = max((i for i, v in enumerate(sorted_values) if v <= target), default=-1)
    hi = lo + 1
    result = []
    while len(result) < k:
        if lo >= 0 and (hi == n or abs(sorted_values[lo] - target) <= abs(sorted_values[hi] - target)):
            result.append(sorted_values[lo])
            lo -= 1
        else:
            result.append(sorted_values[hi])
            hi += 1
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 15, 3: 17, 4: 18, 5: 19, 6: 20, 7: 21, 8: 22, 9: 24, 10: 25, 11: 27 }
