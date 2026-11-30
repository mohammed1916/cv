// Reading used here: the tree is given in level order with null for a missing child. Walking down from the root, each
// node appends its value as the next binary digit, so a path's number is the value built on the way to a leaf.
// A leaf is a node with no children. The answer adds the number of every leaf.
export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with a tree key.')
  const { tree } = input
  if (!Array.isArray(tree) || tree.length < 1 || tree.length > 15) throw new Error('tree lists 1 to 15 entries in level order.')
  if (tree[0] === null) throw new Error('The first entry is the root and cannot be null.')
  for (const v of tree) if (v !== null && v !== 0 && v !== 1) throw new Error('Values are 0, 1, or null for a missing node.')
  return { tree }
}

// Turns a level-order list with nulls into linked nodes. Returns the root node or null.
export function makeTree(levels) {
  const nodes = levels.map((val, id) => (val === null ? null : { id, val, left: null, right: null }))
  if (!nodes[0]) return null
  let next = 1
  const queue = [nodes[0]]
  for (let q = 0; q < queue.length; q += 1) {
    const node = queue[q]
    if (next < nodes.length) { node.left = nodes[next]; next += 1; if (node.left) queue.push(node.left) }
    if (next < nodes.length) { node.right = nodes[next]; next += 1; if (node.right) queue.push(node.right) }
  }
  return nodes[0]
}

// Depth-first walk. Each visit shifts the path number one bit left and adds the node's value. At a leaf the number is
// added to the running total.
export function buildTrace({ tree }) {
  const root = makeTree(tree)
  const frames = []
  let total = 0
  const visited = []
  const snap = extra => ({ visited: visited.slice(), total, node: null, path: null, compare: null, why: null, ...extra })
  frames.push(snap({ pythonLine: PY('def dfs'), phase: 'start', activeLine: L('start the walk at the root with an empty path'), message: `The tree has ${tree.filter(v => v !== null).length} nodes. Start at the root with an empty path number.` }))

  const walk = (node, prefix) => {
    if (!node) return
    const path = prefix * 2 + node.val
    visited.push(node.id)
    frames.push(snap({ pythonLine: PY('prefix = prefix * 2 + node.val'), phase: 'visit', activeLine: L('add this node as the next binary digit'), node: node.id, path,
      message: `At node ${node.id} the value is ${node.val}, so the path so far reads ${path.toString(2)} in binary, which is ${path}.`,
      why: 'Shifting left and adding the value appends one more binary digit to the path.' }))
    const children = (node.left ? 1 : 0) + (node.right ? 1 : 0)
    if (children === 0) {
      total += path
      frames.push(snap({ pythonLine: PY('return prefix'), phase: 'leaf', activeLine: L('a leaf adds its path number to the total'), node: node.id, path,
        compare: { left: { label: 'Children', value: 0 }, right: { label: 'Children needed', value: 0 }, op: '=', verdict: 'No children, so this is a leaf and its path number counts.' },
        message: `Node ${node.id} is a leaf. Its path number ${path} joins the total, which is now ${total}.`,
        why: 'Every leaf finishes one root-to-leaf path, and the answer adds up those numbers.' }))
    } else {
      frames.push(snap({ pythonLine: PY('if node.left is None and node.right is None'), phase: 'branch', activeLine: L('a node with children keeps walking down'), node: node.id, path,
        compare: { left: { label: 'Children', value: children }, right: { label: 'Children needed', value: 0 }, op: '>', verdict: 'It has children, so the walk continues below it.' },
        message: `Node ${node.id} has ${children} child${children === 1 ? '' : 'ren'}, so the path keeps growing into them.` }))
      walk(node.left, path)
      walk(node.right, path)
    }
  }
  walk(root, 0)

  frames.push(snap({ pythonLine: PY('return dfs(root, 0)'), phase: 'done', activeLine: L('return the total of all leaf numbers'), message: `Every leaf has been counted. The sum of the root-to-leaf numbers is ${total}.` }))
  return { input: { tree }, result: total, frames }
}

export const code = `sum the numbers on every root-to-leaf path
  total = 0
  start the walk at the root with an empty path
    if the node is missing, stop
    add this node as the next binary digit
    a leaf adds its path number to the total
    a node with children keeps walking down
  return the total of all leaf numbers`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => {
  const index = code.findIndex(c => c.text.includes(s))
  if (index < 0) throw new Error(`Missing pseudocode line: ${s}`)
  return index + 1
}

export const python = `def sum_root_to_leaf(root):
    def dfs(node, prefix):
        if node is None:
            return 0
        prefix = prefix * 2 + node.val
        if node.left is None and node.right is None:
            return prefix
        return dfs(node.left, prefix) + dfs(node.right, prefix)
    return dfs(root, 0)
`

const PY = s => {
  const index = python.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error(`Missing python line: ${s}`)
  return index + 1
}
