export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || !Array.isArray(v.tree) || !Array.isArray(v.ops)) throw new Error('Enter {"tree": [1,2], "ops": [["insert",3],["get_root"]]}. The tree is a complete tree in level order (no nulls).')
  const { tree, ops } = v
  if (!tree.length || tree.some(x => !Number.isInteger(x) || x < 0 || x > 5000)) throw new Error('tree must be 1+ integers between 0 and 5000 listed in level order (a complete tree has no gaps).')
  if (ops.length > 30 || ops.some(o => !Array.isArray(o) || (o[0] === 'insert' ? o.length !== 2 || !Number.isInteger(o[1]) || o[1] < 0 || o[1] > 5000 : !(o[0] === 'get_root' && o.length === 1)))) throw new Error('ops must be at most 30 entries, each ["insert", value] or ["get_root"].')
  if (tree.length + ops.filter(o => o[0] === 'insert').length > 63) throw new Error('The tree may hold at most 63 nodes in total (capped for visualization).')
  return { tree: [...tree], ops: ops.map(o => [...o]) }
}
const at = s => code.findIndex(c => c.text.includes(s)) + 1
export function buildTrace({ tree, ops }) {
  const values = [...tree]
  const candidates = []
  const frames = [{ phase: 'start', pythonLine: 6, activeLine: at('Scan the existing tree in level order'), values: [...values], candidates: [], node: -1, newNode: -1, opIndex: -1, returned: [], why: 'We do this scan and insert step and repeat it for each operation until the list of operations ends. Every insert needs the front candidate, a node that still has a free child slot, so we first record every such node from the existing tree.', compare: null, message: 'Scan the existing tree in level order and remember every node that still has a free child slot.' }]
  for (let i = 0; i < values.length; i++) {
    const hasLeft = 2 * i + 1 < values.length, hasRight = 2 * i + 2 < values.length
    if (!hasLeft || !hasRight) candidates.push(i)
    frames.push({ phase: 'scan', pythonLine: !hasLeft || !hasRight ? 8 : 7, activeLine: at('if node i has no left child'), values: [...values], candidates: [...candidates], node: i, newNode: -1, opIndex: -1, returned: [],
      why: `Node ${values[i]} at position ${i} ${hasLeft && hasRight ? 'has both child slots filled, so inserts can never go below it through this node' : 'is missing a child slot, so it can take a future insert and joins the candidate queue'}.`,
      compare: { left: { label: 'Children present', value: (hasLeft ? 1 : 0) + (hasRight ? 1 : 0) }, right: { label: 'Needed for full', value: 2 }, op: hasLeft && hasRight ? '==' : '<', verdict: hasLeft && hasRight ? 'Full, so not a candidate.' : 'Has a free slot, so it is a candidate.' },
      message: `Node ${values[i]}: ${hasLeft && hasRight ? 'both children present, not a candidate.' : `${hasLeft ? 'left child present' : 'no left child'}, ${hasRight ? 'right child present' : 'no right child'}: add to the candidate queue.`}` })
  }
  const returned = []
  ops.forEach((op, opIndex) => {
    if (op[0] === 'get_root') {
      returned.push(values[0])
      frames.push({ phase: 'root', pythonLine: 12, activeLine: at('record the root value'), values: [...values], candidates: [...candidates], node: 0, newNode: -1, opIndex, returned: [...returned], why: `Operation ${opIndex + 1} asks for the root. The root is always at position 0, so we return ${values[0]} without changing the tree.`, compare: null, message: `get_root returns the root, ${values[0]}.` })
      return
    }
    const parent = candidates[0]
    const hadLeft = 2 * parent + 1 < values.length
    const child = values.length
    values.push(op[1])
    if (hadLeft) candidates.shift()
    candidates.push(child)
    returned.push(values[parent])
    frames.push({ phase: 'insert', pythonLine: hadLeft ? 19 : 17, activeLine: hadLeft ? at('if hadLeft, remove the front') : at('add val as the next node'), values: [...values], candidates: [...candidates], node: parent, newNode: child, opIndex, returned: [...returned],
      why: `${hadLeft ? `The front candidate ${values[parent]} already has a left child, so ${op[1]} becomes its right child and ${values[parent]} leaves the queue.` : `The front candidate ${values[parent]} has no left child, so ${op[1]} becomes its left child and stays in the queue.`} The new node is added to the back of the queue so later inserts can reach it.`,
      compare: { left: { label: 'Left child present', value: hadLeft ? 1 : 0 }, right: { label: 'Slots needed', value: 2 }, op: '<', verdict: hadLeft ? 'Only the right slot is left, so the parent leaves the queue.' : 'The left slot is free, so the parent stays in the queue.' },
      message: `insert(${op[1]}): the front candidate is ${values[parent]}. ${hadLeft ? 'It already has a left child, so the new node becomes its right child and the parent leaves the queue' : 'It has no left child, so the new node becomes its left child and the parent stays in the queue'}. The new node joins the back of the queue. Returns ${values[parent]}.` })
  })
  frames.push({ phase: 'done', pythonLine: 22, activeLine: at('return the recorded values'), values: [...values], candidates: [...candidates], node: -1, newNode: -1, opIndex: ops.length - 1, returned: [...returned], why: `The loop stops here because every operation in the list has been processed. The recorded return values are the answer.`, compare: null, message: `Returned values: [${returned.join(', ')}].` })
  return { input: { tree, ops }, result: returned, finalValues: values, frames }
}
export const code = `Scan the existing tree in level order; a node with a free child slot is a candidate
for each node i in level order
  if node i has no left child or no right child, append i to candidates
for each operation in order
  if the operation is insert(val)
    let parent be the front of candidates, and hadLeft whether parent has a left child
    add val as the next node, child
    if hadLeft, remove the front of candidates
    append child to candidates, and record parent's value as the return value
  if the operation is get_root, record the root value as the return value
return the recorded values`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `from collections import deque

def cbt_inserter(tree, ops):
    values = list(tree)
    candidates = deque()
    for i in range(len(values)):
        if 2 * i + 1 >= len(values) or 2 * i + 2 >= len(values):
            candidates.append(i)
    returned = []
    for op in ops:
        if op[0] == 'get_root':
            returned.append(values[0])
            continue
        parent = candidates[0]
        had_left = 2 * parent + 1 < len(values)
        child = len(values)
        values.append(op[1])
        if had_left:
            candidates.popleft()
        candidates.append(child)
        returned.append(values[parent])
    return returned`
