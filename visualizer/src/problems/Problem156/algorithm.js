// Walk down the left spine. Each node takes the previous node as its right child and the
// saved right child of the previous node as its left child.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin at the root with no previous node and no saved right child.' },
  { id: 'save_next', label: 'Save next', description: 'Remember the left child, because it is the next node to turn.' },
  { id: 'relink_left', label: 'Relink left', description: 'The left child becomes the saved right child of the previous node.' },
  { id: 'save_right', label: 'Save right', description: 'Remember the current right child before it is overwritten.' },
  { id: 'relink_right', label: 'Relink right', description: 'The current node takes the previous node as its right child.' },
  { id: 'advance', label: 'Advance', description: 'The current node becomes the previous node, and the saved left child becomes the current node.' },
  { id: 'done', label: 'Complete', description: 'The last node turned is the new root of the upside-down tree.' },
]

// Visual limit (not a solver limit): the scene draws at most 63 level-order entries.
const VISUAL_LIMIT = 63

// Input: a JSON array of the tree in level order, with null for a missing child. The first
// entry is the root. Each right child needs a left sibling, as the problem requires.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array in level order, for example [1,2,3,4,5] with null for a missing child.')
  }
  if (!Array.isArray(values) || values.length < 1) throw new Error('Enter a non-empty JSON array in level order.')
  if (!Number.isInteger(values[0])) throw new Error('The first entry is the root and must be an integer.')
  if (!values.every(v => v === null || Number.isInteger(v))) throw new Error('Entries must be integers or null.')
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene draws at most ${VISUAL_LIMIT} entries.`)
  makeTree(values)
  return values
}

// Level-order builder: each non-null node consumes the next two entries as its children.
function makeTree(values) {
  const nodes = []
  const make = v => {
    if (v === null) return null
    const node = { id: nodes.length, val: v, left: null, right: null }
    nodes.push(node)
    return node
  }
  const root = make(values[0])
  const queue = [root]
  let i = 1
  for (let head = 0; head < queue.length && i < values.length; head++) {
    const node = queue[head]
    node.left = make(values[i++])
    if (i < values.length) node.right = make(values[i++])
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
    if (node.right && !node.left) throw new Error('A right child needs a left sibling in an upside-down tree.')
  }
  return { root, nodes }
}

function serialize(root) {
  if (!root) return []
  const out = []
  const queue = [root]
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head]
    if (!node) { out.push(null); continue }
    out.push(node.val)
    queue.push(node.left, node.right)
  }
  while (out.length && out[out.length - 1] === null) out.pop()
  return out
}

export const code = [
  'FUNCTION upsideDown(root)',
  '  cur ← root, prev ← none, prevRight ← none',
  '  WHILE cur is not none',
  '    nxt ← cur.left',
  '    cur.left ← prevRight',
  '    prevRight ← cur.right',
  '    cur.right ← prev',
  '    prev ← cur',
  '    cur ← nxt',
  '  RETURN prev',
]

export const python = `def upside_down(root):
    cur, prev, prev_right = root, None, None
    while cur:
        nxt = cur.left
        cur.left = prev_right
        prev_right = cur.right
        cur.right = prev
        prev = cur
        cur = nxt
    return prev`

// Same shape in pseudocode and Python, so each line maps to itself.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }

export function buildTrace(values) {
  const { root, nodes } = makeTree(values)
  let cur = root
  let prev = null
  let prevRight = null
  let nxt = null
  const idOf = node => (node ? node.id : null)
  const label = node => (node ? String(node.val) : 'none')
  const frames = []
  const snap = fields => frames.push({
    links: nodes.map(n => ({ id: n.id, val: n.val, left: idOf(n.left), right: idOf(n.right) })),
    cur: idOf(cur), prev: idOf(prev), prevRight: idOf(prevRight), nxt: idOf(nxt), ...fields,
  })

  snap({ phase: 'start', activeLine: 2, why: `We turn one node at a time and repeat until no nodes are left on the left spine. The walk starts at the root ${root.val}, with nothing turned yet.`, compare: null, message: `Start at the root ${root.val}. Its left spine becomes the new right-hand spine.` })
  while (cur) {
    nxt = cur.left
    snap({ phase: 'save_next', activeLine: 4, why: `Save the left child ${label(nxt)} of ${cur.val} first. Overwriting the link would lose the rest of the spine below it.`, compare: null, message: `Save the left child ${label(nxt)} as the next node.` })
    cur.left = prevRight
    snap({ phase: 'relink_left', activeLine: 5, why: `${cur.val}.left takes the saved right child ${label(prevRight)}, which belongs on the left in the flipped tree.`, compare: null, message: `${cur.val}.left = ${label(prevRight)} (the saved right child).` })
    prevRight = cur.right
    snap({ phase: 'save_right', activeLine: 6, why: `Save ${cur.val}'s right child ${label(prevRight)} before the next line overwrites it. It will become the left child of the next node.`, compare: null, message: `Save ${cur.val}'s right child ${label(prevRight)} for the next node's left.` })
    cur.right = prev
    snap({ phase: 'relink_right', activeLine: 7, why: `${cur.val}.right takes the previous node ${label(prev)}, which turns this link around.`, compare: null, message: `${cur.val}.right = ${label(prev)} (the previous node).` })
    prev = cur
    cur = nxt
    nxt = null
    snap({ phase: 'advance', activeLine: 8, why: `${prev.val} is now done, so it becomes the previous node. The loop checks the next node ${label(cur)} against none before it repeats.`, compare: { left: { label: 'Next node', value: label(cur) }, right: { label: 'Stop value', value: 'none' }, op: cur ? '≠' : '=', verdict: cur ? 'Not none, so the loop runs again.' : 'It is none, so the loop stops.' }, message: `Previous node is now ${prev.val}. ${cur ? `Next node to turn is ${cur.val}.` : 'No nodes are left to turn.'}` })
  }
  const result = serialize(prev)
  snap({ phase: 'done', activeLine: 10, why: `The loop stops here because the next node is none, so no nodes are left to turn. The last node turned, ${label(prev)}, is the new root.`, compare: null, message: `New root ${prev ? prev.val : 'none'}. Level order: [${result.map(v => (v === null ? 'null' : v)).join(', ')}].` })
  return { input: values, result, frames }
}
