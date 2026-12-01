// Post-order DFS over a level-order tree: each call returns its subtree sum and adds |left - right| to the total.
export const VISUAL_MAX_ENTRIES = 31

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the running total of tilts to 0.' },
  { id: 'start', label: 'Call on root', description: 'Start the post-order helper at the root.' },
  { id: 'null', label: 'Empty child', description: 'An empty subtree has sum 0 and contributes no tilt.' },
  { id: 'left', label: 'Left subtree', description: 'Recurse into the left child to obtain its subtree sum.' },
  { id: 'right', label: 'Right subtree', description: 'Recurse into the right child to obtain its subtree sum.' },
  { id: 'tilt', label: 'Node tilt', description: 'The tilt of this node is the absolute difference of the two child sums.' },
  { id: 'accumulate', label: 'Accumulate', description: 'Add this node tilt to the running total.' },
  { id: 'return', label: 'Return sum', description: 'Return node value + left sum + right sum to the parent.' },
  { id: 'done', label: 'Complete', description: 'Return the accumulated total tilt.' },
]

// Input: level-order JSON array, null for a missing node (LeetCode format).
// Official constraints: 0 to 10^4 nodes, and -1000 <= Node.val <= 1000 (checked against local-reference raw text).
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a level-order JSON array such as [1,2,3,null,4].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  if (values.length > 0 && (values[0] === null || values[0] === undefined)) throw new Error('The root (first entry) cannot be null in a non-empty tree.')
  let nodes = 0
  for (const value of values) {
    if (value === null) continue
    if (!Number.isInteger(value)) throw new Error(`Node values must be integers or null, found ${JSON.stringify(value)}.`)
    if (value < -1000 || value > 1000) throw new Error('Node values must be between -1000 and 1000.')
    nodes++
  }
  if (nodes > 10000) throw new Error('The tree may have at most 10^4 nodes.')
  if (values.length > VISUAL_MAX_ENTRIES) throw new Error(`Visual limit: the tree view shows at most ${VISUAL_MAX_ENTRIES} array entries.`)
  return values
}

export function buildTrace(values) {
  const n = values.length
  const present = index => index < n && values[index] !== null
  const frames = []
  const sums = {}
  const tilts = {}
  let total = 0

  const push = fields => frames.push({
    node: null, stack: [], leftSum: null, rightSum: null, tilt: null,
    total, sums: { ...sums }, tilts: { ...tilts }, ...fields,
  })

  function postOrder(index, stack) {
    if (!present(index)) {
      push({ phase: 'null', activeLine: 4, stack: [...stack], why: 'The recursion stops here because this child is empty. An empty subtree has sum 0 and no tilt, so we return 0 to the parent.', message: 'Empty child: return sum 0, no tilt.' })
      return 0
    }
    const value = values[index]
    const here = [...stack, index]
    const leftIndex = 2 * index + 1
    const rightIndex = 2 * index + 2

    push({ phase: 'left', activeLine: 5, node: index, stack: here, why: `Node ${value} exists, so its tilt depends on both child sums. We go down the left side first and wait for its sum.`, message: `Node ${value} is not empty: recurse into its left child.` })
    const leftSum = postOrder(leftIndex, here)

    push({ phase: 'right', activeLine: 6, node: index, stack: here, leftSum, why: `The left subtree of ${value} sums to ${leftSum}. Now we go down the right side to get the right sum.`, message: `Node ${value}: left sum is ${leftSum}. Recurse into its right child.` })
    const rightSum = postOrder(rightIndex, here)

    const tilt = Math.abs(leftSum - rightSum)
    push({ phase: 'tilt', activeLine: 7, node: index, stack: here, leftSum, rightSum, tilt,
      why: `Both child sums are known, so we measure how far node ${value} leans. The tilt is the absolute gap between ${leftSum} and ${rightSum}.`,
      compare: { left: { label: 'Left sum', value: leftSum }, right: { label: 'Right sum', value: rightSum }, op: leftSum >= rightSum ? '>=' : '<', verdict: `The tilt is |${leftSum} - ${rightSum}| = ${tilt}.` },
      message: `Node ${value}: tilt = |${leftSum} - ${rightSum}| = ${tilt}.` })

    const before = total
    total += tilt
    tilts[index] = tilt
    push({ phase: 'accumulate', activeLine: 8, node: index, stack: here, leftSum, rightSum, tilt,
      why: `The tilt of node ${value} is added to the running total, which was ${before} and becomes ${total}.`, compare: null,
      message: `Accumulate: total = ${before} + ${tilt} = ${total}.` })

    const subtreeSum = value + leftSum + rightSum
    sums[index] = subtreeSum
    push({ phase: 'return', activeLine: 9, node: index, stack: here, leftSum, rightSum, tilt,
      why: `We backtrack from node ${value} to its parent. The subtree sum passed up is ${value} + ${leftSum} + ${rightSum} = ${subtreeSum}.`, compare: null,
      message: `Return ${value} + ${leftSum} + ${rightSum} = ${subtreeSum} to the parent.` })
    return subtreeSum
  }

  push({ phase: 'init', activeLine: 2, why: 'We start with no tilt counted, so the running total is 0.', message: 'Start with total = 0.' })
  push({ phase: 'start', activeLine: 10, node: n > 0 ? 0 : null, why: n > 0 ? 'The helper is called on the root, and the recursion will visit every node once in post-order.' : 'The tree is empty, so the helper is called on null and returns 0.', message: n > 0 ? 'Call postOrder on the root.' : 'Empty tree: call postOrder on null.' })
  postOrder(0, [])
  push({ phase: 'done', activeLine: 11, why: `The loop stops here because every node has been visited and no subtree is left. The total tilt is ${total}.`, message: `Done: total tilt = ${total}.` })
  return { input: values, result: total, frames }
}

export const code = [
  'FUNCTION findTilt(root)',
  '  total ← 0',
  '  FUNCTION postOrder(node)',
  '    IF node is empty THEN RETURN 0',
  '    leftSum ← postOrder(node.left)',
  '    rightSum ← postOrder(node.right)',
  '    tilt ← |leftSum − rightSum|',
  '    total ← total + tilt',
  '    RETURN node.val + leftSum + rightSum',
  '  postOrder(root)',
  '  RETURN total',
]

export const python = `class Solution:
    def findTilt(self, root):
        self.total_tilt = 0
        def post_order(node):
            if not node:
                return 0
            left_sum = post_order(node.left)
            right_sum = post_order(node.right)
            self.total_tilt += abs(left_sum - right_sum)
            return node.val + left_sum + right_sum
        post_order(root)
        return self.total_tilt`

// Pseudocode line -> Python line (Python uses the LeetCode TreeNode with .val, .left and .right).
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9, 8: 9, 9: 10, 10: 11, 11: 12 }
