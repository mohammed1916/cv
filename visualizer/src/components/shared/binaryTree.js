// Binary trees in LeetCode-style level order: null marks a missing child, and the children of a
// missing node are not listed. Parsed trees are nested objects {val, left, right}; an empty tree is null.
// Each node has a path id: '' for the root, then 'L' or 'R' for each step down.
// Parsing checks the representation only. It does not enforce official node-count or value bounds.

export function parseTreeInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the tree as a JSON level-order array with null for missing children, for example [1,2,3,null,4].')
  }
  if (!Array.isArray(values)) throw new Error('The tree must be a JSON array.')
  values.forEach((slot, index) => {
    if (slot !== null && !Number.isInteger(slot)) throw new Error(`Entry ${index} must be an integer or null.`)
  })
  return fromLevelOrder(values)
}

export function fromLevelOrder(values) {
  if (values.length === 0 || values[0] === null) {
    if (values.some(slot => slot !== null)) throw new Error('The root is missing, but other entries are present.')
    return null
  }
  const root = { val: values[0], left: null, right: null }
  const queue = [root]
  let index = 1
  for (let next = 0; next < queue.length; next++) {
    const node = queue[next]
    for (const side of ['left', 'right']) {
      if (index >= values.length) break
      const slot = values[index]
      index += 1
      if (slot !== null) {
        const child = { val: slot, left: null, right: null }
        node[side] = child
        queue.push(child)
      }
    }
  }
  if (values.slice(index).some(slot => slot !== null)) {
    throw new Error(`Entry ${index} cannot be attached to a node. Check the nulls for missing children.`)
  }
  return root
}

// Canonical level-order array: children of existing nodes, trailing nulls removed.
export function toLevelOrder(root) {
  if (!root) return []
  const out = [root.val]
  const queue = [root]
  for (let next = 0; next < queue.length; next++) {
    for (const child of [queue[next].left, queue[next].right]) {
      if (child) {
        out.push(child.val)
        queue.push(child)
      } else {
        out.push(null)
      }
    }
  }
  while (out.length > 0 && out[out.length - 1] === null) out.pop()
  return out
}

// Layout for drawing: in-order index sets x, depth sets y. Edges go from parent path to child path.
export function layoutTree(root) {
  const nodes = []
  const edges = []
  let order = 0
  const visit = (node, path, depth) => {
    if (!node) return
    visit(node.left, path + 'L', depth + 1)
    nodes.push({ path, value: node.val, depth, order })
    order += 1
    if (node.left) edges.push({ from: path, to: path + 'L' })
    if (node.right) edges.push({ from: path, to: path + 'R' })
    visit(node.right, path + 'R', depth + 1)
  }
  visit(root, '', 0)
  const total = Math.max(1, nodes.length)
  return {
    nodes: nodes.map(node => ({ path: node.path, value: node.value, depth: node.depth, x: (node.order + 0.5) / total, y: node.depth })),
    edges,
    maxDepth: nodes.reduce((max, node) => Math.max(max, node.depth), 0),
  }
}
