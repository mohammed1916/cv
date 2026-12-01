// Recursive flatten: when a node has a child list, flatten that child list first,
// splice it in right after the node, then reattach the saved next chain at its tail.

export const phases = [
  { id: 'start', label: 'Start', description: 'Check for an empty list before any pointer changes.' },
  { id: 'visit', label: 'Visit node', description: 'Walk the current line one node at a time.' },
  { id: 'save', label: 'Save next', description: 'Keep the node next pointer, because splicing will overwrite it.' },
  { id: 'recurse', label: 'Flatten child', description: 'Flatten the child list first, so its own children are already spliced.' },
  { id: 'splice', label: 'Splice child', description: 'Link the flattened child after the node and clear the child pointer.' },
  { id: 'tail', label: 'Find tail', description: 'Walk to the last node of the flattened child list.' },
  { id: 'link', label: 'Reattach next', description: 'Connect the tail to the saved next chain in both directions.' },
  { id: 'advance', label: 'Advance', description: 'Move to the next node on the current line.' },
  { id: 'done', label: 'Complete', description: 'Return the head; the list has no child pointers left.' },
]

// Input: a chain such as "3->7->11->null", with child lists attached as
// "with child [chain] at value". Several clauses may follow one chain.
// Official constraints (verified locally): at most 1000 nodes, 1 <= val <= 10^5.
// Visual limit (not a solver limit): the diagram keeps at most 15 nodes.
const VISUAL_MAX_NODES = 15
const VALUE_MIN = 1
const VALUE_MAX = 100000

export function parseInput(text) {
  const source = String(text ?? '').trim()
  if (source === '') throw new Error('Describe the list, for example 3->7->11->15->null.')
  let pos = 0
  const fail = message => { throw new Error(`${message} (at character ${pos + 1}).`) }
  const expect = token => {
    if (!source.startsWith(token, pos)) fail(`Expected "${token}"`)
    pos += token.length
  }
  const readValue = () => {
    const match = /^\d+/.exec(source.slice(pos))
    if (!match) fail('Expected a value')
    pos += match[0].length
    const value = Number(match[0])
    if (value < VALUE_MIN || value > VALUE_MAX) fail(`Values must be between ${VALUE_MIN} and ${VALUE_MAX}`)
    return value
  }

  function parseChain() {
    const values = [readValue()]
    for (;;) {
      expect('->')
      if (source.startsWith('null', pos)) { pos += 4; break }
      values.push(readValue())
    }
    if (new Set(values).size !== values.length) fail('Values must be distinct within one chain')
    const clauses = []
    while (source.startsWith(' with child [', pos)) {
      pos += ' with child ['.length
      const child = parseChain()
      expect(']')
      expect(' at ')
      const at = readValue()
      if (!values.includes(at)) fail(`No node ${at} in this chain`)
      if (clauses.some(clause => clause.at === at)) fail(`Node ${at} already has a child list`)
      clauses.push({ at, child })
    }
    return { values, clauses }
  }

  const chain = parseChain()
  if (pos !== source.length) fail('Unexpected text after the list')
  if (countNodes(chain) > VISUAL_MAX_NODES) throw new Error(`The visual keeps at most ${VISUAL_MAX_NODES} nodes.`)
  return chain
}

function countNodes(chain) {
  return chain.values.length + chain.clauses.reduce((sum, clause) => sum + countNodes(clause.child), 0)
}

export function buildTrace(chain) {
  const frames = []
  const byId = new Map()
  let nextId = 0

  // Build the nodes: the main chain first, then each child chain in clause order.
  function build(parsed) {
    const ids = parsed.values.map(val => {
      const node = { id: nextId++, val, prev: null, next: null, child: null }
      byId.set(node.id, node)
      return node.id
    })
    ids.forEach((id, index) => {
      const node = byId.get(id)
      if (index > 0) { node.prev = ids[index - 1] }
      if (index + 1 < ids.length) { node.next = ids[index + 1] }
    })
    parsed.clauses.forEach(clause => {
      const headId = build(clause.child)
      const owner = ids[parsed.values.indexOf(clause.at)]
      byId.get(owner).child = headId
    })
    return ids[0]
  }

  const head = build(chain)

  const table = () => [...byId.values()].map(node => ({ ...node }))
  const orderFrom = id => {
    const order = []
    for (let cur = id; cur !== null && order.length <= byId.size; cur = byId.get(cur).next) order.push(cur)
    return order
  }
  let depth = 0
  const push = fields => frames.push({
    nodes: table(),
    order: orderFrom(head),
    depth,
    cur: null,
    saved: null,
    flat: null,
    ...fields,
  })

  function flatten(headId) {
    if (headId === null) {
      push({ phase: 'start', activeLine: 2, why: 'The loop never starts because the child list is empty, so there is nothing to flatten here.', message: 'Empty list: return it unchanged.' })
      return null
    }
    let cur = headId
    while (cur !== null) {
      push({ phase: 'visit', activeLine: 4, cur, why: (cur === head ? 'We walk the list and repeat: when a node has a child list, flatten that child first and splice it in after the node, then reattach the saved next chain. This stops when a line runs out of nodes. ' : '') + 'Visit this node and check its child pointer. A child list means the node must be flattened before the walk continues.', compare: { left: { label: 'Child list', value: byId.get(cur).child === null ? 'empty' : 'present' }, right: { label: 'Needed', value: 'present' }, op: '=', verdict: byId.get(cur).child === null ? 'No child list, so this node is kept as it is.' : 'A child list exists, so it must be flattened first.' }, message: `Visit ${byId.get(cur).val}.` })
      const node = byId.get(cur)
      if (node.child !== null) {
        const saved = node.next
        push({ phase: 'save', activeLine: 6, cur, saved, why: 'The splice will overwrite next, so the old next node is saved first. It is the chain that must be reattached after the child list.', message: `${node.val} has a child list: save its next pointer${saved === null ? ' (none)' : ` (${byId.get(saved).val})`}.` })
        depth++
        const flat = flatten(node.child)
        depth--
        node.next = flat
        byId.get(flat).prev = cur
        node.child = null
        push({ phase: 'splice', activeLine: 8, cur, saved, flat, why: 'The flattened child now follows this node, and its child pointer is cleared so only next and prev links remain.', message: `Splice the flattened child list after ${node.val}; clear its child pointer.` })
        let tail = flat
        while (byId.get(tail).next !== null) {
          tail = byId.get(tail).next
          push({ phase: 'tail', activeLine: 9, cur, saved, flat, why: 'We must walk to the last node of the flattened child before the saved chain can be attached. This walk stops when next is empty.', message: `Walk to the tail: now at ${byId.get(tail).val}.` })
        }
        if (saved !== null) {
          byId.get(tail).next = saved
          byId.get(saved).prev = tail
          push({ phase: 'link', activeLine: 10, cur, saved, flat, why: 'The tail now points to the saved next node in both directions, so the rest of the line is restored after the flattened child.', message: `Reattach the saved chain after ${byId.get(tail).val}.` })
        }
      }
      cur = byId.get(cur).next
      push({ phase: 'advance', activeLine: 11, cur, why: cur === null ? 'The loop stops here because this line has no more nodes. Control returns to the level above.' : 'Advance to the next node on this line and repeat the loop body.', message: cur === null ? 'End of this line.' : `Advance to ${byId.get(cur).val}.` })
    }
    return headId
  }

  const result = flatten(head)
  push({ phase: 'done', activeLine: 12, cur: null, why: 'The loop stops here because every line is finished and no child pointers remain. The flattened head is returned.', message: 'Done. The list is flat: no child pointers remain.' })
  return { input: chain, result: orderFrom(result).map(id => byId.get(id).val), frames }
}

export const code = [
  'FUNCTION flatten(head)',
  '  IF head is empty THEN RETURN head',
  '  cur ← head',
  '  WHILE cur is not empty',
  '    IF cur.child is not empty THEN',
  '      saved ← cur.next',
  '      flatChild ← flatten(cur.child)',
  '      cur.next ← flatChild; flatChild.prev ← cur; cur.child ← empty',
  '      tail ← last node of flatChild (walk next pointers)',
  '      IF saved is not empty THEN tail.next ← saved; saved.prev ← tail',
  '    cur ← cur.next',
  '  RETURN head',
]

export const python = `class Node:
    def __init__(self, val, prev=None, next=None, child=None):
        self.val = val
        self.prev = prev
        self.next = next
        self.child = child

def flatten(head):
    if not head:
        return head
    cur = head
    while cur:
        if cur.child:
            saved = cur.next
            flat_child = flatten(cur.child)
            cur.next = flat_child
            flat_child.prev = cur
            cur.child = None
            tail = flat_child
            while tail.next:
                tail = tail.next
            if saved:
                tail.next = saved
                saved.prev = tail
        cur = cur.next
    return head`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 8, 2: 9, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 8: 16, 9: 19, 10: 22, 11: 25, 12: 26 }
