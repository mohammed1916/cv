import { createListTracker } from '../../components/shared/listPointerModel.js'

export function parseInput(text) {
  const ops = JSON.parse(text)
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 300) throw new Error('Enter 1–300 operations: ["get", i], ["addAtHead", v], ["addAtTail", v], ["addAtIndex", i, v] or ["deleteAtIndex", i].')
  for (const op of ops) {
    const [name, a, b] = op
    if (!['get', 'addAtHead', 'addAtTail', 'addAtIndex', 'deleteAtIndex'].includes(name)) throw new Error(`Unknown operation ${name}.`)
    if (name === 'addAtIndex') { if (!Number.isInteger(a) || !Number.isInteger(b) || Math.abs(b) > 1000) throw new Error('addAtIndex needs an integer index and an integer value.') }
    else if (name === 'addAtHead' || name === 'addAtTail') { if (!Number.isInteger(a) || Math.abs(a) > 1000) throw new Error('Values are integers with |v| ≤ 1000.') }
    else if (!Number.isInteger(a)) throw new Error('Indices are integers.')
  }
  return ops
}

export const code = `class MyLinkedList {
  constructor() {
    this.dummy = { val: 0, next: null } // dummy = sentinel node whose next is null
    this.size = 0
  }
  runOperation(name, index, value) {
    const valid = name === 'get' || name === 'deleteAtIndex' ? index >= 0 && index < this.size : index >= 0 && index <= this.size
    if (!valid) return name === 'get' ? -1 : undefined // if the index is invalid, change nothing
    let prev = this.dummy // prev = dummy
    for (let hop = 0; hop < index; hop++) prev = prev.next // walk prev forward index times
    if (name === 'get') return prev.next.val // return cur.value
    if (name === 'deleteAtIndex') {
      const doomed = prev.next // doomed = prev.next
      prev.next = doomed.next // then prev.next = doomed.next
      this.size -= 1
      return undefined
    }
    const fresh = { val: value, next: null } // otherwise, new = node with value
    fresh.next = prev.next // new.next = prev.next
    prev.next = fresh // prev.next = new and size += 1
    this.size += 1
    return undefined // return the list
  }
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

// Singly linked list with a sentinel head. Every operation walks `prev` from the dummy node, then rewrites next pointers.
export function buildTrace(ops) {
  const table = { dummy: { val: 'dummy', next: null } }
  let nextId = 0, size = 0
  const tracker = createListTracker()
  const values = () => { const out = []; for (let id = table.dummy.next; id !== null; id = table[id].next) out.push(table[id].val); return out }
  const log = []
  const frames = []
  const push = (phase, op, returned, activeLine, message, pointers = [], hot = [], pythonLine = 0, why = message, compare = null) => frames.push({
    phase, op, returned, activeLine, message, why, compare, pythonLine, list: values(), size, log: log.map(x => ({ ...x })),
    view: tracker.snapshot(table, 'dummy', [{ label: 'dummy', nodeId: 'dummy' }, ...pointers], hot, { title: 'Nodes and next pointers', doubly: false }),
  })
  push('start', null, null, L('dummy = sentinel node'), 'An empty list: only the dummy sentinel exists, and dummy.next is null.', [], [], 8,
    'We repeat one list operation at a time until every operation is applied. The dummy sentinel is the fixed starting point; with no nodes its next is null and the size is 0.')
  ops.forEach((op, i) => {
    const [name, a, b] = op
    const call = `${name}(${[a, b].filter(x => x !== undefined).join(', ')})`
    const index = name === 'addAtHead' ? 0 : name === 'addAtTail' ? size : a
    const valid = name === 'get' || name === 'deleteAtIndex' ? index >= 0 && index < size : index >= 0 && index <= size
    let returned = null
    if (name === 'get') returned = valid ? null : -1
    const entry = { name, args: name === 'addAtIndex' ? [a, b] : [a], returned: null }
    log.push(entry)
    if (!valid) {
      if (name === 'get') entry.returned = returned
      const rangeCompare = { left: { label: 'Index', value: index }, right: { label: 'Length', value: size }, op: index < 0 ? '<' : '>', verdict: 'Outside the allowed range, so the operation changes nothing.' }
      push(name === 'get' ? 'get' : 'splice', i, entry.returned, L('if the index is invalid'), `${call}: index ${index} is outside the list (length ${size}), so nothing changes${name === 'get' ? ' and -1 is returned' : ''}.`, [{ label: 'prev', nodeId: 'dummy' }], [], name === 'get' ? 13 : name === 'deleteAtIndex' ? 30 : 21,
        `${call} asks for position ${index}, but the list holds ${size} node${size === 1 ? '' : 's'}. That position does not exist, so the early return fires and nothing changes${name === 'get' ? ', and -1 is returned' : ''}.`, rangeCompare)
      return
    }
    // Walk prev to the node just before the target position (for get, cur lands on the target).
    let prev = 'dummy'
    push('walk', i, null, L('prev = dummy'), `${call}: prev starts at dummy; it must advance ${index} time${index === 1 ? '' : 's'} to stand just before position ${index}.`, [{ label: 'prev', nodeId: prev }], [], name === 'get' ? 14 : name === 'deleteAtIndex' ? 31 : 22,
      `${call} is valid for length ${size}. prev starts at the dummy so it can stand just before position ${index}, which takes ${index} hop${index === 1 ? '' : 's'}.`)
    for (let hop = 0; hop < index; hop++) {
      prev = table[prev].next
      const reached = hop + 1 === index
      push('walk', i, null, L('walk prev forward index times'), `prev = prev.next moves to node ${prev} (value ${table[prev].val}), hop ${hop + 1} of ${index}.`, [{ label: 'prev', nodeId: prev }], [], name === 'get' ? 16 : name === 'deleteAtIndex' ? 33 : 24,
        reached ? `Hop ${hop + 1} lands prev on node ${prev}, which is the position just before ${index}. The walk loop stops here because its count has reached ${index}.` : `Hop ${hop + 1} moves prev to node ${prev}. The walk has ${index - hop - 1} hop${index - hop - 1 === 1 ? '' : 's'} left, so the loop keeps going.`,
        { left: { label: 'Hops done', value: hop + 1 }, right: { label: 'Hops needed', value: index }, op: reached ? '==' : '<', verdict: reached ? 'Reached, so the loop stops.' : 'Not there yet, so keep walking.' })
    }
    if (name === 'get') {
      const cur = table[prev].next
      entry.returned = table[cur].val
      push('get', i, entry.returned, L('return cur.value'), `${call}: cur = prev.next is node ${cur}; return its value ${entry.returned}.`, [{ label: 'prev', nodeId: prev }, { label: 'cur', nodeId: cur }], [cur], 17,
        `cur = prev.next is the node at position ${index}, holding ${entry.returned}. That value is the answer, and the operation returns it without changing the list.`)
    } else if (name === 'deleteAtIndex') {
      const doomed = table[prev].next
      push('splice', i, null, L('doomed = prev.next'), `${call}: doomed = prev.next is node ${doomed} (value ${table[doomed].val}).`, [{ label: 'prev', nodeId: prev }, { label: 'doomed', nodeId: doomed }], [doomed], 34,
        `doomed = prev.next is the node at position ${index}, holding ${table[doomed].val}. It is still linked, so we keep a handle on it before rewiring.`)
      table[prev].next = table[doomed].next
      size -= 1
      push('splice', i, null, L('then prev.next = doomed.next'), `prev.next = doomed.next: node ${prev === 'dummy' ? 'dummy' : prev} now skips node ${doomed}, which is detached from the list.`, [{ label: 'prev', nodeId: prev }, { label: 'doomed', nodeId: doomed }], [prev], 34,
        `prev.next = doomed.next makes the list skip node ${doomed}, so it is detached. The size drops to ${size}. This is the last change for this operation.`)
    } else {
      const value = name === 'addAtIndex' ? b : a
      const fresh = nextId++
      table[fresh] = { val: value, next: null }
      push('splice', i, null, L('otherwise, new = node with value'), `${call}: create node ${fresh} (value ${value}); it is not linked yet, so it appears detached with next = null.`, [{ label: 'prev', nodeId: prev }, { label: 'new', nodeId: fresh }], [fresh], 25,
        `A new node ${fresh} holds ${value}. It is not linked yet, so its next pointer is null and it floats beside the list.`)
      table[fresh].next = table[prev].next
      push('splice', i, null, L('new.next = prev.next'), `new.next = prev.next: the new node points at what prev used to point at (${table[fresh].next === null ? 'null' : `node ${table[fresh].next}`}).`, [{ label: 'prev', nodeId: prev }, { label: 'new', nodeId: fresh }], [fresh], 25,
        `new.next = prev.next copies the link that prev used to hold, so the new node now points at ${table[fresh].next === null ? 'nothing' : `node ${table[fresh].next}`}. The rest of the list is still reachable.`)
      table[prev].next = fresh
      size += 1
      push('splice', i, null, L('prev.next = new and size += 1'), `prev.next = new: node ${prev} now points at node ${fresh}, completing the splice. Length is ${size}.`, [{ label: 'prev', nodeId: prev }, { label: 'new', nodeId: fresh }], [fresh], 26,
        `prev.next = new links the node in at position ${index}. The length rises to ${size}, and the list is complete for this operation.`)
    }
  })
  push('done', ops.length - 1, null, L('return the list'), `Final list: [${values().join(', ')}].`, [], [], 52,
    `The loop stops here because every operation has been applied. The final list, read from dummy.next, is [${values().join(', ')}].`)
  const final = frames.at(-1)
  final.log = log
  return { input: ops, result: log.filter(x => x.name === 'get').map(x => x.returned), log, frames }
}

export const python = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class MyLinkedList:
    def __init__(self):
        self.dummy = ListNode(0)
        self.size = 0

    def get(self, index):
        if index < 0 or index >= self.size:
            return -1
        cur = self.dummy.next
        for _ in range(index):
            cur = cur.next
        return cur.val

    def add_at_index(self, index, val):
        if index < 0 or index > self.size:
            return
        prev = self.dummy
        for _ in range(index):
            prev = prev.next
        prev.next = ListNode(val, prev.next)
        self.size += 1

    def delete_at_index(self, index):
        if index < 0 or index >= self.size:
            return
        prev = self.dummy
        for _ in range(index):
            prev = prev.next
        prev.next = prev.next.next
        self.size -= 1

def linked_list_operations(ops):
    lst = MyLinkedList()
    results = []
    for op in ops:
        name = op[0]
        if name == 'get':
            results.append(lst.get(op[1]))
        elif name == 'addAtHead':
            lst.add_at_index(0, op[1])
        elif name == 'addAtTail':
            lst.add_at_index(lst.size, op[1])
        elif name == 'addAtIndex':
            lst.add_at_index(op[1], op[2])
        else:
            lst.delete_at_index(op[1])
    return results`
