// Post-order DFS: each subtree sum is its root value plus the sums of both children.
// Count every sum, then return the sums that share the highest count.

// Visual limit only: each frame stores a full snapshot of the sums and counts.
// The official limit is 10^4 nodes; the solver below has no such cap.
export const VISUAL_LIMIT = 31

export const phases = [
  { id: 'init', label: 'Start', description: 'Build the tree from the level-order list and start with empty counts.' },
  { id: 'enter', label: 'Visit node', description: 'Visit a node. Its subtree sum needs both children first, so recurse into them.' },
  { id: 'base', label: 'Empty child', description: 'A missing child contributes 0 to its parent sum.' },
  { id: 'combine', label: 'Subtree sum', description: 'All children are finished, so this node subtree sum is its value plus the child sums.' },
  { id: 'count', label: 'Count sum', description: 'Increase the frequency of this subtree sum.' },
  { id: 'select', label: 'Highest frequency', description: 'Find the largest frequency among all sums.' },
  { id: 'done', label: 'Complete', description: 'Return every sum whose frequency is the largest.' },
]

// Official constraints: 1 <= nodes <= 10^4, -10^5 <= Node.val <= 10^5 (LeetCode level-order list).
export function parseInput(text) {
  const source = String(text ?? '').trim()
  let values
  try {
    values = JSON.parse(source)
  } catch {
    throw new Error('Enter a level-order list such as [5,2,-3] or [1,null,2].')
  }
  if (!Array.isArray(values)) throw new Error('Enter a JSON array, e.g. [5,2,-3].')
  if (values.length === 0 || values[0] === null) throw new Error('The root (first entry) must be a number.')
  if (!values.every(value => value === null || Number.isInteger(value))) throw new Error('Entries must be integers or null.')
  const count = values.filter(value => value !== null).length
  if (count > 10000) throw new Error('Official constraint: at most 10^4 nodes.')
  if (values.some(value => value !== null && Math.abs(value) > 1e5)) throw new Error('Official constraint: -10^5 <= Node.val <= 10^5.')
  if (count > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the walkthrough accepts up to ${VISUAL_LIMIT} nodes because each step stores a full snapshot.`)
  }
  return values
}

// LeetCode level-order rule: the entries after the root are read two at a time (left, right) for
// each node taken from a queue; a null entry means no child there. Node ids are list positions.
export function buildTree(values) {
  const make = index => (values[index] === null ? null : { id: index, val: values[index], left: null, right: null })
  const root = make(0)
  const queue = [root]
  let next = 1
  for (let head = 0; head < queue.length && next < values.length; head += 1) {
    const node = queue[head]
    node.left = next < values.length ? make(next) : null
    next += 1
    node.right = next < values.length ? make(next) : null
    next += 1
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
  }
  return root
}

export function buildTrace(values) {
  const root = buildTree(values)
  const frames = []
  const sums = {}
  const counts = new Map()
  const countList = () => [...counts.entries()].map(([sum, count]) => ({ sum, count }))
  const snap = fields => frames.push({
    nodeId: null, total: null, best: null, result: null,
    sums: { ...sums }, counts: countList(), ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it for every node until the whole tree is summed. Each subtree sum needs its children first, so we walk bottom-up. Counts start empty.', message: 'Counts start empty. Walk the tree bottom-up, post-order.' })

  function subtreeSum(node, parent = null, side = null) {
    if (node === null) {
      snap({ phase: 'base', activeLine: 4, parentId: parent ? parent.id : null, side, why: 'A missing child has no values below it, so it contributes 0 to its parent sum and is not counted itself. This is where the recursion stops going down.', message: 'Empty child: its contribution is 0.' })
      return 0
    }
    snap({ phase: 'enter', activeLine: 4, nodeId: node.id, why: `Visit node ${node.val}. Its subtree sum is ${node.val} plus the sums of both children, so we recurse into the children before we can finish this node.`,
      message: `Visit node ${node.val}. Its subtree sum needs both children first.` })
    const left = subtreeSum(node.left, node, 'left')
    const right = subtreeSum(node.right, node, 'right')
    const total = node.val + left + right
    snap({ phase: 'combine', activeLine: 5, nodeId: node.id, total, why: `The recursion backtracks to ${node.val}: both children have returned ${left} and ${right}, so the subtree sum is ${node.val} + ${left} + ${right} = ${total}.`,
      message: `Subtree sum at ${node.val} = ${node.val} + ${left} + ${right} = ${total}.` })
    sums[node.id] = total
    counts.set(total, (counts.get(total) ?? 0) + 1)
    snap({ phase: 'count', activeLine: 6, nodeId: node.id, total, why: `Record the sum ${total} in the frequency map. It has now been seen ${counts.get(total)} time(s), and ${total} is returned to the parent.`,
      message: `counts[${total}] is now ${counts.get(total)}. Return ${total} to the parent.` })
    return total
  }

  subtreeSum(root)

  const best = Math.max(...counts.values())
  const result = [...counts.entries()].filter(([, count]) => count === best).map(([sum]) => sum).sort((a, b) => a - b)
  snap({ phase: 'select', activeLine: 8, best, why: `The recursion has finished and every subtree sum is counted. The loop stops here: the largest count in the map is ${best}, so only sums with that count can be the answer.`, message: `The largest frequency is ${best}.` })
  snap({ phase: 'done', activeLine: 9, best, result, why: `Return every sum whose count equals ${best}. These are the ties, so the answer is [${result.join(', ')}].`,
    message: `Done. Most frequent subtree sum(s), each seen ${best} time(s): [${result.join(', ')}].` })
  return { input: [...values], result, frames, tree: root }
}

export const code = [
  'FUNCTION mostFrequentSubtreeSum(root)',
  '  counts ← empty map from sum to frequency',
  '  FUNCTION subtreeSum(node)',
  '    IF node is null THEN RETURN 0',
  '    total ← node.val + subtreeSum(left) + subtreeSum(right)',
  '    counts[total] ← counts[total] + 1, then RETURN total',
  '  subtreeSum(root)',
  '  best ← largest frequency in counts',
  '  RETURN every sum whose frequency equals best',
]

export const python = `from collections import Counter

def most_frequent_subtree_sum(root):
    counts = Counter()
    def subtree_sum(node):
        if node is None:
            return 0
        total = node.val + subtree_sum(node.left) + subtree_sum(node.right)
        counts[total] += 1
        return total
    subtree_sum(root)
    best = max(counts.values())
    return [s for s, c in counts.items() if c == best]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 8, 6: 9, 7: 11, 8: 12, 9: 13 }
