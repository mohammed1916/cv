// Delete a node from a singly linked list when only that node is given (no head).
// Trick: copy the next node's value into this node, then unlink the next node.
// The input is a list of values plus the value of the node to delete (values are unique).

export const phases = [
  { id: 'start', label: 'Start', description: 'Only the node to delete is given. It is not the tail, so it has a next node.' },
  { id: 'copy', label: 'Copy next value', description: 'Overwrite the node value with the value of the next node. The next node is still linked for now.' },
  { id: 'unlink', label: 'Skip next node', description: 'Point the node past its next node, which removes that next node from the chain.' },
  { id: 'done', label: 'Complete', description: 'The chain now lacks the deleted value, and the node count drops by one.' },
]

// Official constraints: 2 <= node count <= 1000, values in -1000..1000 and unique, and the node is in the list and is not the tail.
// Visual limit: at most 12 nodes so the chain fits on screen.
export const VISUAL_MAX_NODES = 12

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with list and node, for example {"list": [4, 5, 1, 9], "node": 5}.')
  }
  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.list)) throw new Error('Input needs a list array and an integer node value.')
  const { list, node } = parsed
  if (!Number.isInteger(node)) throw new Error('node must be an integer value.')
  if (list.length < 2) throw new Error('The list needs at least two nodes.')
  if (list.length > VISUAL_MAX_NODES) throw new Error(`Visual limit: at most ${VISUAL_MAX_NODES} nodes. The official limit is far larger.`)
  if (!list.every(value => Number.isInteger(value))) throw new Error('Every node value must be an integer.')
  if (new Set(list).size !== list.length) throw new Error('Node values must be unique.')
  const index = list.indexOf(node)
  if (index === -1) throw new Error(`node = ${node} is not in the list.`)
  if (index === list.length - 1) throw new Error('The node to delete must not be the tail.')
  return { list: [...list], node }
}

export function buildTrace({ list, node }) {
  const target = list.indexOf(node)
  const frames = []
  const snap = fields => frames.push({ values: [], target, source: null, unlinked: false, message: '', ...fields })

  snap({ phase: 'start', activeLine: 1, values: [...list],
    why: `We copy one value and skip one node, then stop. There is no loop, so the method is one pass with no searching. Here the target is ${node} at index ${target}, and the chain is [${list.join(', ')}].`,
    message: `Delete ${node}. The head is not given, so the node itself must be changed.` })

  // Step 1: copy the successor's value into the target node. The successor is still in the chain.
  const copied = [...list]
  copied[target] = list[target + 1]
  snap({ phase: 'copy', activeLine: 2, values: copied, source: target + 1, unlinked: false,
    why: `The node cannot reach its predecessor, so it takes the next node's value instead. ${list[target + 1]} overwrites ${node} at index ${target}, and the next node still holds ${list[target + 1]}.`,
    message: `Copy ${list[target + 1]} from the next node into this node (${node} is overwritten). The next node is still linked.` })

  // Step 2: skip the successor, which removes it from the chain.
  const result = copied.filter((_, index) => index !== target + 1)
  snap({ phase: 'unlink', activeLine: 3, values: [...result], source: null, unlinked: true,
    why: `Now the node points past index ${target + 1}. That node held ${list[target + 1]}, so it is no longer reachable and drops out of the chain.`,
    message: `Point this node past the old next node. The chain is now [${result.join(', ')}].` })

  snap({ phase: 'done', activeLine: 3, values: [...result], source: null, unlinked: true,
    why: `The procedure stops here because both assignments are done. ${node} is gone and the chain has ${result.length} nodes, one fewer than before.`,
    message: `Done: ${node} is gone from the chain.` })
  return { input: { list: [...list], node }, result, frames }
}

export const code = [
  'FUNCTION deleteNode(node)',
  '  node.val ← node.next.val',
  '  node.next ← node.next.next',
]

export const python = `class ListNode:
    def __init__(self, x):
        self.val = x
        self.next = None

def delete_node(node):
    node.val = node.next.val
    node.next = node.next.next`

// Pseudocode line -> Python line (1-based).
export const pythonLineMap = { 1: 6, 2: 7, 3: 8 }
