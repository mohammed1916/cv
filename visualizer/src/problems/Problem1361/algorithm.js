export const phases = [
  { id: 'start', label: 'Start', description: 'Each node should have at most one parent, and exactly one node should have no parent: the root.' },
  { id: 'indegree', label: 'Count parents', description: 'For each child listed, add one to its parent count. A count of 2 or more means two parents, so the answer is false.' },
  { id: 'root', label: 'Find root', description: 'Exactly one node must have no parent. Zero roots or several roots make the answer false.' },
  { id: 'walk', label: 'Walk from root', description: 'Walk down from the root. Every node must be reached exactly once, which rules out cycles and disconnected pieces.' },
  { id: 'done', label: 'Complete', description: 'Return whether the nodes form exactly one binary tree.' },
]

export const examples = [
  { label: 'One tree', input: '{"n":4,"leftChild":[1,-1,3,-1],"rightChild":[2,-1,-1,-1]}' },
  { label: 'Node with two parents', input: '{"n":4,"leftChild":[1,-1,3,-1],"rightChild":[2,3,-1,-1]}' },
  { label: 'Two components', input: '{"n":4,"leftChild":[1,0,-1,-1],"rightChild":[-1,-1,-1,-1]}' },
  { label: "Single node", input: "{\"n\":1,\"leftChild\":[-1],\"rightChild\":[-1]}" },
  { label: "Cycle has no root", input: "{\"n\":3,\"leftChild\":[1,2,0],\"rightChild\":[-1,-1,-1]}" },
  { label: "Twelve isolated roots", input: "{\"n\":12,\"leftChild\":[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1],\"rightChild\":[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]}" },
  { label: "Long run: 12-node chain", input: "{\"n\":12,\"leftChild\":[10,3,5,-1,11,-1,8,9,-1,-1,-1,-1],\"rightChild\":[-1,-1,-1,0,-1,1,-1,-1,4,-1,7,2]}" },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || !Array.isArray(data.leftChild) || !Array.isArray(data.rightChild)) throw new Error('Use an object with n, leftChild and rightChild lists.')
  const { n } = data
  if (!Number.isInteger(n) || n < 1 || n > 12) throw new Error('n must be from 1 to 12 in this visualization.')
  if (data.leftChild.length !== n || data.rightChild.length !== n) throw new Error('leftChild and rightChild must each have n entries.')
  for (const v of [...data.leftChild, ...data.rightChild]) {
    if (!Number.isInteger(v) || v < -1 || v >= n) throw new Error('Each child must be -1 or a node index from 0 to n - 1.')
  }
  return { n, leftChild: data.leftChild, rightChild: data.rightChild }
}

export function buildTrace({ n, leftChild, rightChild }) {
  const parents = Array(n).fill(0)
  const snap = (extra = {}) => ({ n, leftChild, rightChild, parents: [...parents], ...extra })
  const frames = [{ phase: 'start', activeLine: L('const parents = Array'), pythonLine: P('parents = [0]'), snapshot: snap(),
    message: `${n} nodes; a valid tree has exactly one root and no node with two parents.`, why: 'Before any counting, the rules to check are fixed: no node may have two parents, and exactly one node may have none.', compare: null }]
  let ok = true
  for (let v = 0; v < n && ok; v++) {
    for (const child of [leftChild[v], rightChild[v]]) {
      if (child === -1) continue
      parents[child]++
      if (parents[child] > 1) ok = false
    }
    frames.push({ phase: 'indegree', activeLine: L('parents[child]++'), pythonLine: P('parents[child] += 1'), snapshot: snap({ current: v }),
      message: `Node ${v} lists children ${[leftChild[v], rightChild[v]].filter(c => c !== -1).join(' and ') || 'none'}.`, why: 'Each listed child gains one parent from node v. A parent count above 1 breaks the tree rule, so the highest count so far is checked.', compare: { left: { label: 'Highest parent count', value: Math.max(...parents) }, right: { label: 'Allowed parents', value: 1 }, op: '<=', verdict: ok ? 'No node has two parents yet.' : 'A node has two parents, so the answer is false.' } })
    if (!ok) {
      frames.push({ phase: 'done', activeLine: L('return false'), pythonLine: P('return False'), snapshot: snap({ current: v }),
        message: 'A node has two parents, so these nodes cannot form one tree.', why: 'A binary tree allows each node exactly one parent. The count above shows the violation, so no walk is needed.', compare: { left: { label: 'Highest parent count', value: Math.max(...parents) }, right: { label: 'Allowed parents', value: 1 }, op: '>', verdict: 'Above the limit, so the answer is false.' }, result: false })
      return { input: { n, leftChild, rightChild }, result: false, frames }
    }
  }
  const roots = parents.map((p, i) => (p === 0 ? i : -1)).filter(i => i !== -1)
  frames.push({ phase: 'root', activeLine: L('const roots ='), pythonLine: P('roots ='), snapshot: snap({ roots }),
    message: `Nodes without a parent: ${roots.length ? roots.join(', ') : 'none'}.`, why: 'A root is a node that no other node lists as a child. A valid tree needs exactly one, and the walk must start from it.', compare: { left: { label: 'Roots found', value: roots.length }, right: { label: 'Required roots', value: 1 }, op: '=', verdict: roots.length === 1 ? 'Exactly one root, so the walk can start.' : 'Not exactly one root, so the answer is false.' } })
  if (roots.length !== 1) {
    frames.push({ phase: 'done', activeLine: L('return false'), pythonLine: P('return False'), snapshot: snap({ roots }),
      message: `There must be exactly one root, but there are ${roots.length}.`, why: 'Zero roots means every node has a parent, which forces a cycle. Several roots means separate pieces. Either way the nodes are not one tree.', compare: { left: { label: 'Roots found', value: roots.length }, right: { label: 'Required roots', value: 1 }, op: '≠', verdict: 'Not exactly one root, so the answer is false.' }, result: false })
    return { input: { n, leftChild, rightChild }, result: false, frames }
  }
  const seen = new Set()
  const stack = [roots[0]]
  let result = true
  while (stack.length) {
    const v = stack.pop()
    if (seen.has(v)) { result = false; break }
    seen.add(v)
    frames.push({ phase: 'walk', activeLine: L('const v = stack.pop()'), pythonLine: P('v = stack.pop()'), snapshot: snap({ current: v, seen: [...seen] }),
      message: `Visit node ${v}; ${seen.size} of ${n} reached so far.`, why: 'The walk visits each child once from its parent. Recording each visit lets the walk notice a node reached twice and count the nodes reached.', compare: null })
    for (const child of [leftChild[v], rightChild[v]]) if (child !== -1) stack.push(child)
  }
  result = result && seen.size === n
  frames.push({ phase: 'done', activeLine: L('return seen.size'), pythonLine: P('return len(seen)'), snapshot: snap({ seen: [...seen] }),
    message: `${seen.size} of ${n} nodes are reachable from the root; ${result ? 'so they form one tree.' : 'so some node is left out or repeated.'}`, why: 'The walk has ended, so the reached count is final. The nodes form one tree only when that count equals n.', compare: { left: { label: 'Nodes reached', value: seen.size }, right: { label: 'Total nodes', value: n }, op: '=', verdict: result ? 'Every node is reached exactly once.' : 'Some node is missing or was reached twice.' }, result })
  return { input: { n, leftChild, rightChild }, result, frames }
}

export const code = `function validateBinaryTreeNodes(n, leftChild, rightChild) {
  const parents = Array(n).fill(0)
  for (let v = 0; v < n; v++) {
    for (const child of [leftChild[v], rightChild[v]]) {
      if (child !== -1) parents[child]++
      if (child !== -1 && parents[child] > 1) return false
    }
  }
  const roots = []
  for (let v = 0; v < n; v++) if (parents[v] === 0) roots.push(v)
  if (roots.length !== 1) return false
  const seen = new Set()
  const stack = [roots[0]]
  while (stack.length > 0) {
    const v = stack.pop()
    if (seen.has(v)) return false
    seen.add(v)
    for (const child of [leftChild[v], rightChild[v]]) if (child !== -1) stack.push(child)
  }
  return seen.size === n
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def validate_binary_tree_nodes(n, left_child, right_child):
    parents = [0] * n
    for v in range(n):
        for child in (left_child[v], right_child[v]):
            if child != -1:
                parents[child] += 1
                if parents[child] > 1:
                    return False
    roots = [v for v in range(n) if parents[v] == 0]
    if len(roots) != 1:
        return False
    seen = set()
    stack = [roots[0]]
    while stack:
        v = stack.pop()
        if v in seen:
            return False
        seen.add(v)
        for child in (left_child[v], right_child[v]):
            if child != -1:
                stack.append(child)
    return len(seen) == n
`
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1
