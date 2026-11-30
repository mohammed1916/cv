// Perfect binary tree stored in level order: node i has children 2i+1 and 2i+2, so no pointers are needed to find them.
export const phases = [
  { id: 'start', label: 'Start', description: 'The root is the leftmost node of level 0, and no next pointers exist yet.' },
  { id: 'level', label: 'Next level', description: 'Start a level at its leftmost node; move down once that level is linked.' },
  { id: 'link', label: 'Link children', description: 'Link left child to right child, and this right child to the left child of the next node.' },
  { id: 'advance', label: 'Walk the level', description: 'Follow next pointers across the current level.' },
  { id: 'done', label: 'Complete', description: 'Every node points to its right neighbour on the same level; the last node of each level points to null.' },
]

// Visual limit: 0, 1, 3, 7 or 15 slots, meaning up to four levels. Values are integers from -100 to 100.
const SIZES = [0, 1, 3, 7, 15]
export function parseInput(text) {
  let values
  try { values = JSON.parse(text) } catch { throw new Error('Enter the tree as a JSON array in level order, e.g. [1,2,3].') }
  if (!Array.isArray(values) || !SIZES.includes(values.length)) throw new Error('A perfect tree has 0, 1, 3, 7 or 15 nodes in level order for this trace.')
  if (!values.every(v => Number.isInteger(v) && v >= -100 && v <= 100)) throw new Error('Node values must be integers from -100 to 100.')
  return values
}

// nxt[i] is the index of the node's next pointer, or -1 when it is null.
export function buildTrace(values) {
  const n = values.length
  const nxt = Array(n).fill(-1)
  const frames = []
  const nameOf = i => (i === -1 ? 'null' : String(values[i]))
  const snap = (phase, activeLine, message, extra = {}) =>
    frames.push({ phase, activeLine, message, values: [...values], nxt: [...nxt], why: null, compare: null, ...extra })

  let leftmost = 0
  snap('start', 2, n ? `Start with the root ${values[0]} as the leftmost node of level 0.` : 'Empty tree: nothing to link.', {
    why: n
      ? `We link one level at a time and repeat until the level below has no nodes. The root ${values[0]} is the only node on level 0, so the walk starts there.`
      : 'We link one level at a time and repeat until no level is left. The tree is empty, so there is nothing to link.',
    leftmost, node: null, changed: null,
  })
  while (2 * leftmost + 1 < n) {
    snap('level', 3, `Node ${values[leftmost]} has a left child, so the next level exists.`, {
      why: `Node ${values[leftmost]} sits at index ${leftmost}, so its left child is at index ${2 * leftmost + 1}. That index must be inside the ${n} stored nodes for another level to exist.`,
      compare: { left: { label: 'Left child index', value: 2 * leftmost + 1 }, right: { label: 'Node count', value: n }, op: '<', verdict: 'In range, so the next level exists.' },
      leftmost, node: null, changed: null,
    })
    let node = leftmost
    snap('level', 4, `Start linking the level at its leftmost node ${values[node]}.`, {
      why: `The level starts at ${values[node]}, its leftmost node. Walking next pointers from here reaches every node on the level once.`,
      leftmost, node, changed: null,
    })
    while (node !== -1) {
      const left = 2 * node + 1, right = 2 * node + 2
      nxt[left] = right
      snap('link', 6, `Set ${values[left]}.next to ${values[right]}, its sibling under the same parent.`, {
        why: `${values[left]} and ${values[right]} are both children of ${values[node]}, so they are siblings and ${values[left]}.next becomes ${values[right]} directly.`,
        leftmost, node, changed: left,
      })
      if (nxt[node] !== -1) {
        nxt[right] = 2 * nxt[node] + 1
        snap('link', 7, `${values[node]}.next is ${values[nxt[node]]}, so ${values[right]}.next is its left child ${values[nxt[right]]}.`, {
          why: `${values[node]} has a next node ${values[nxt[node]]}, so ${values[right]} must point to the left child of that node, which is ${values[nxt[right]]}.`,
          compare: { left: { label: 'node.next', value: nameOf(nxt[node]) }, right: { label: 'null', value: 'null' }, op: '≠', verdict: 'Not null, so the right child links across to the next parent.' },
          leftmost, node, changed: right, pythonLine: 12,
        })
      } else {
        snap('link', 7, `${values[node]} has no next node on this level, so ${values[right]}.next stays null.`, {
          why: `${values[node]} is the last node of its level, so ${values[right]} is the rightmost node and its next pointer stays null.`,
          compare: { left: { label: 'node.next', value: 'null' }, right: { label: 'null', value: 'null' }, op: '=', verdict: 'Null, so there is nothing to link across.' },
          leftmost, node, changed: null,
        })
      }
      const prev = node
      node = nxt[node]
      if (node === -1) {
        snap('advance', 8, `End of level: ${values[prev]} has no next node, so the walk ends.`, {
          why: `The loop stops here because node is null: ${values[prev]} was the last node on its level, so this level has no more nodes to link.`,
          compare: { left: { label: 'node', value: 'null' }, right: { label: 'null', value: 'null' }, op: '=', verdict: 'Equal, so the inner loop stops.' },
          leftmost, node: null, changed: null,
        })
      } else {
        snap('advance', 8, `Move along next to ${values[node]}.`, {
          why: `${values[prev]}.next is ${values[node]}, which is not null, so the inner loop repeats with ${values[node]}.`,
          compare: { left: { label: 'node', value: values[node] }, right: { label: 'null', value: 'null' }, op: '≠', verdict: 'Not null, so the inner loop continues.' },
          leftmost, node, changed: null,
        })
      }
    }
    leftmost = 2 * leftmost + 1
    snap('level', 9, `Move down: the next level starts at ${values[leftmost]}.`, {
      why: `The level is fully linked, so the walk moves down to index ${leftmost}, the leftmost node of the next level, which is ${values[leftmost]}.`,
      leftmost, node: null, changed: null,
    })
  }
  snap('done', 10, 'Every node points to its right neighbour on the same level.', {
    why: n
      ? `The loop stops here because node ${values[leftmost]} at index ${leftmost} has no left child: index ${2 * leftmost + 1} is not less than ${n}, so there is no level below.`
      : 'The loop never runs because there are no nodes, so there is nothing to link.',
    compare: { left: { label: 'Left child index', value: 2 * leftmost + 1 }, right: { label: 'Node count', value: n }, op: '≥', verdict: 'Out of range, so the outer loop stops.' },
    leftmost: null, node: null, changed: null,
  })
  return { input: values, result: nxt, frames }
}

export const code = [
  { line: 1, text: 'connect(root): link each node to its right neighbour on its level' },
  { line: 2, text: 'leftmost = root' },
  { line: 3, text: 'while leftmost has a left child' },
  { line: 4, text: 'node = leftmost' },
  { line: 5, text: 'while node is not null' },
  { line: 6, text: 'node.left.next = node.right' },
  { line: 7, text: 'if node.next is not null, node.right.next = node.next.left' },
  { line: 8, text: 'node = node.next' },
  { line: 9, text: 'leftmost = leftmost.left' },
  { line: 10, text: 'return root' },
]

export const python = `def connect(values):
    n = len(values)
    nxt = [-1] * n
    leftmost = 0
    while 2 * leftmost + 1 < n:
        node = leftmost
        while node != -1:
            left = 2 * node + 1
            right = 2 * node + 2
            nxt[left] = right
            if nxt[node] != -1:
                nxt[right] = 2 * nxt[node] + 1
            node = nxt[node]
        leftmost = 2 * leftmost + 1
    return nxt`

// Pseudocode line -> Python line of the same operation.
export const pythonLineMap = { 1: 1, 2: 4, 3: 5, 4: 6, 5: 7, 6: 10, 7: 11, 8: 13, 9: 14, 10: 15 }
