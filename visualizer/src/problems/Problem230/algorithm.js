// In-order traversal of a binary search tree visits values in ascending order,
// so the k-th visited node is the k-th smallest. The walk stops as soon as it is found.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the in-order walk at the root with count 0 and no answer yet.' },
  { id: 'descend', label: 'Go left', description: 'Recurse into the left subtree first. An empty child returns at once.' },
  { id: 'visit', label: 'Visit node', description: 'Left values are finished, so this node is the next smallest: increment the count.' },
  { id: 'found', label: 'k-th found', description: 'The count equals k, so this node holds the answer and the walk stops.' },
  { id: 'right', label: 'Go right', description: 'The count is still below k, so continue into the right subtree.' },
  { id: 'done', label: 'Complete', description: 'Return the value of the k-th visited node.' },
]

// Authored input format: JSON {"root": [level-order values with null gaps], "k": n}.
// Size and value limits are parse-time checks; they are not verified against the archive.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"root": [3, 1, 4, null, 2], "k": 1}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.root) || !Number.isInteger(parsed.k)) {
    throw new Error('Provide "root" as a level-order array and an integer "k".')
  }
  const levels = parsed.root
  if (levels.length < 1 || levels.length > 10000) throw new Error('The tree needs between 1 and 10000 array entries.')
  if (levels[0] === null) throw new Error('The root value cannot be null.')
  if (!levels.every(value => value === null || Number.isInteger(value))) throw new Error('Tree values must be integers or null.')
  const nodes = buildNodes(levels)
  const inorderValues = inorderOf(nodes).map(id => nodes[id].val)
  if (inorderValues.length !== levels.filter(v => v !== null).length) {
    throw new Error('Every non-null entry must hang from the tree (check the null placeholders).')
  }
  for (let i = 1; i < inorderValues.length; i++) {
    if (inorderValues[i] <= inorderValues[i - 1]) throw new Error('The tree must be a binary search tree: in-order values must strictly increase.')
  }
  if (!Number.isInteger(parsed.k) || parsed.k < 1 || parsed.k > inorderValues.length) {
    throw new Error(`k must be between 1 and the node count (${inorderValues.length}).`)
  }
  return { levels, k: parsed.k }
}

// Level-order array -> node table. A node's id is its index in the array.
function buildNodes(levels) {
  const nodes = levels.map((val, id) => (val === null ? null : { id, val, left: null, right: null }))
  let next = 1
  const queue = [0]
  for (let q = 0; q < queue.length; q++) {
    const node = nodes[queue[q]]
    if (next < levels.length) {
      if (nodes[next]) { node.left = next; queue.push(next) }
      next++
    }
    if (next < levels.length) {
      if (nodes[next]) { node.right = next; queue.push(next) }
      next++
    }
  }
  return nodes
}

function inorderOf(nodes) {
  const order = []
  const stack = []
  let current = nodes[0] ? 0 : null
  while (current !== null || stack.length > 0) {
    while (current !== null) {
      stack.push(current)
      current = nodes[current].left
    }
    current = stack.pop()
    order.push(current)
    current = nodes[current].right
  }
  return order
}

export function buildTrace({ levels, k }) {
  const nodes = buildNodes(levels)
  // Static layout for the scene: x follows in-order rank (so sorted order reads left to right), y is depth.
  const layout = nodes.map(node => node && { ...node, x: 0, y: 0 })
  inorderOf(nodes).forEach((id, rank) => { layout[id].x = rank })
  const depthOf = (id, depth = 0) => {
    layout[id].y = depth
    if (layout[id].left !== null) depthOf(layout[id].left, depth + 1)
    if (layout[id].right !== null) depthOf(layout[id].right, depth + 1)
  }
  depthOf(0)
  const tree = { nodes: layout.filter(Boolean), root: 0 }

  const frames = []
  const visited = []
  let count = 0
  let answer = null
  const push = (phase, activeLine, message, activeId, why, compare = null) => frames.push({
    phase, activeLine, message, activeId, count, k, answer, visited: [...visited], why, compare,
  })

  push('init', 2, `Start the in-order walk at the root with count 0, looking for k = ${k}.`, 0,
    `We do this step and repeat it until the count reaches k = ${k}. The walk starts at the root, where no node has been counted yet, so the count is 0.`)

  function inorder(id) {
    if (id === null || answer !== null) {
      push('descend', 4, id === null ? 'Empty child: return at once.' : 'Answer already found: return.', id,
        id === null
          ? 'This child is empty, so there are no smaller values to count here. The call returns at once and the walk backtracks to the parent.'
          : `The loop stops here because the answer is already set. Nothing else is visited, so the walk unwinds without counting more nodes.`)
      return
    }
    const node = layout[id]
    push('descend', 5, `Node ${node.val}: recurse into the left subtree first.`, id,
      `Every value in the left subtree of ${node.val} is smaller than ${node.val}. So the walk finishes the left side before it counts ${node.val}.`)
    inorder(node.left)
    if (answer !== null) return
    count += 1
    visited.push(id)
    push('visit', 7, `Visit node ${node.val}: count = ${count}.`, id,
      `The left side of ${node.val} is finished, so ${node.val} is the next smallest value. Counting it makes the count ${count}.`)
    if (count === k) {
      answer = id
      push('found', 8, `count = k = ${k}, so node ${node.val} is the k-th smallest.`, id,
        `The loop stops here because count = ${count} equals k = ${k}. Node ${node.val} is the ${k}-th smallest value, so its right subtree is not visited.`,
        { left: { label: 'Count', value: count }, right: { label: 'k', value: k }, op: '=', verdict: 'Equal, so this node is the answer and the walk stops.' })
    }
    push('right', 9, `count = ${count} is below k = ${k}, so recurse into the right subtree.`, id,
      `The walk backtracks to ${node.val} with count ${count}, which is below k = ${k}. The answer is still ahead, and the larger values sit in the right subtree of ${node.val}.`,
      { left: { label: 'Count', value: count }, right: { label: 'k', value: k }, op: '<', verdict: 'Still below, so search the right subtree.' })
    inorder(node.right)
  }

  inorder(0)
  const value = answer === null ? null : layout[answer].val
  push('done', 11, value === null ? 'No answer.' : `Done: the ${k}-th smallest value is ${value}.`, answer ?? -1,
    value === null ? 'The loop stops here because the walk has finished without a count of k.' : `The loop stops here because the walk has finished. The answer is ${value}, the value recorded when count reached k = ${k}.`)
  return { input: { levels, k }, result: value, frames, tree }
}

export const code = [
  'FUNCTION kthSmallest(root, k)',
  '  count ← 0, answer ← none',
  '  FUNCTION inorder(node)',
  '    IF node is none OR answer is set THEN RETURN',
  '    inorder(node.left)',
  '    IF answer is set THEN RETURN',
  '    count ← count + 1',
  '    IF count = k THEN answer ← node.val, RETURN',
  '    inorder(node.right)',
  '  inorder(root)',
  '  RETURN answer',
]

export const python = `def kth_smallest(root, k):
    count = 0
    answer = None
    def inorder(node):
        nonlocal count, answer
        if node is None or answer is not None:
            return
        inorder(node.left)
        if answer is not None:
            return
        count += 1
        if count == k:
            answer = node.val
            return
        inorder(node.right)
    inorder(root)
    return answer`

// Pseudocode line -> Python line, for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 8, 6: 9, 7: 11, 8: 12, 9: 15, 10: 16, 11: 17 }
