// BST search for the closest value: walk one root-to-leaf path and keep the best candidate seen.
// Input is [levelOrderValues, target]. Slot i has children 2i+1 and 2i+2; null means no node there.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin at the root, which is the first closest candidate.' },
  { id: 'check', label: 'Compare', description: 'Compare the current node with the best value so far. Ties go to the smaller value.' },
  { id: 'move', label: 'Descend', description: 'The target decides the direction: left when it is smaller than the node, right otherwise.' },
  { id: 'done', label: 'Complete', description: 'The walk reached a missing child, so return the best value.' },
]

// Accepts only a two-item JSON array: the level-order tree and the target.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON: [level-order values with null for gaps, target].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Enter JSON: [level-order values with null for gaps, target].')
  const [values, target] = parsed
  if (!Array.isArray(values) || values.length === 0) throw new Error('The tree needs at least a root value.')
  if (values[0] === null) throw new Error('The root slot cannot be null.')
  if (typeof target !== 'number' || !Number.isFinite(target)) throw new Error('The target must be a finite number.')
  values.forEach((value, index) => {
    if (value === null) return
    if (typeof value !== 'number' || !Number.isFinite(value)) throw new Error(`Slot ${index} must be a finite number or null.`)
    if (index > 0 && values[Math.floor((index - 1) / 2)] === null) throw new Error(`Slot ${index} has a value, but its parent slot is empty.`)
  })
  // Binary-search-tree order: everything left of a node is not larger, everything right is not smaller.
  const ordered = (index, low, high) => {
    if (index >= values.length || values[index] === null) return true
    const value = values[index]
    if (value < low || value > high) return false
    return ordered(2 * index + 1, low, value) && ordered(2 * index + 2, value, high)
  }
  if (!ordered(0, -Infinity, Infinity)) throw new Error('The values must form a binary search tree.')
  return { values: [...values], target }
}

// Closest value, ties to the smaller value. The tie rule is from a remembered draft, not yet verified.
export function buildTrace({ values, target }) {
  const frames = []
  const path = []
  let best = 0
  let closest = values[0]
  const distance = value => Math.abs(value - target)
  const push = fields => frames.push({ path: [...path], best, closest, target, ...fields })

  push({
    phase: 'init', current: null, activeLine: 3,
    why: `We walk down the tree and repeat one step until we reach a missing child. The root ${closest} starts as the closest candidate, because the walk has not compared anything yet.`,
    compare: null,
    message: `Start at the root ${closest}; it is the closest candidate so far.`,
  })

  let index = 0
  while (index < values.length && values[index] !== null) {
    const value = values[index]
    path.push(index)
    const previous = closest
    const improved = distance(value) < distance(closest) || (distance(value) === distance(closest) && value < closest)
    if (improved) {
      best = index
      closest = value
    }
    const nodeDistance = distance(value)
    const bestDistance = distance(previous)
    push({
      phase: 'check', current: index, activeLine: 5, improved,
      why: improved
        ? `Node ${value} is ${nodeDistance} away from ${target}, and the best ${previous} is ${bestDistance} away. The node is closer, or equally close with a smaller value, so it becomes the closest.`
        : `Node ${value} is ${nodeDistance} away from ${target}, and the best ${previous} is ${bestDistance} away. The node does not beat it, so the best stays.`,
      compare: {
        left: { label: `Distance of ${value}`, value: nodeDistance },
        right: { label: `Best distance (${previous})`, value: bestDistance },
        op: nodeDistance < bestDistance ? '<' : nodeDistance === bestDistance ? '=' : '>',
        verdict: improved ? `${value} is the new closest.` : `${previous} stays the closest.`,
      },
      message: improved
        ? `${value} is closer to ${target} than the best so far, so it becomes the closest.`
        : `${value} is not closer to ${target} than ${closest}; the best stays.`,
    })
    const goLeft = target < value
    push({
      phase: 'move', current: index, activeLine: 6,
      why: `The search tree says smaller values sit on the left. Target ${target} is ${goLeft ? 'smaller' : 'not smaller'} than node ${value}, so the walk moves ${goLeft ? 'left' : 'right'}.`,
      compare: {
        left: { label: 'Target', value: target },
        right: { label: `Node ${value}`, value },
        op: goLeft ? '<' : '>=',
        verdict: goLeft ? 'Go left, toward the smaller values.' : 'Go right, since the target is not smaller.',
      },
      message: `${target} is ${goLeft ? 'smaller' : 'not smaller'} than ${value}, so go ${goLeft ? 'left' : 'right'}.`,
    })
    index = goLeft ? 2 * index + 1 : 2 * index + 2
  }

  push({
    phase: 'done', current: null, activeLine: 7,
    why: `The loop stops here because the walk reached a missing child, so there is nothing left to compare. The closest value is ${closest}.`,
    compare: null,
    message: `The walk ends at a missing child. Closest value: ${closest}.`,
  })
  return { input: { values, target }, result: closest, frames }
}

export const code = [
  'FUNCTION closestValue(root, target)',
  '  node ← root',
  '  closest ← root.value',
  '  WHILE node is not NULL',
  '    IF node.value is closer to target than closest (ties keep the smaller value) THEN closest ← node.value',
  '    IF target < node.value THEN node ← node.left ELSE node ← node.right',
  '  RETURN closest',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def closest_value(root, target):
    node = root
    closest = root.val
    while node:
        if (abs(node.val - target), node.val) < (abs(closest - target), closest):
            closest = node.val
        node = node.left if target < node.val else node.right
    return closest`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 10, 5: 11, 6: 13, 7: 14 }
