export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.values) || spec.values.length > 15) throw new Error('Use up to 15 values.')
  if (spec.values.some(v => !Number.isInteger(v) || Math.abs(v) > 100)) throw new Error('Values are integers from -100 to 100.')
  if (!Number.isInteger(spec.insert) || Math.abs(spec.insert) > 100) throw new Error('insert is an integer from -100 to 100.')
  const n = spec.values.length
  // A sorted cycle has at most one place where the value drops (the wrap back to the start).
  const drops = spec.values.filter((v, i) => v > spec.values[(i + 1) % n]).length
  if (n > 0 && drops > 1) throw new Error('values must already form a sorted circular list.')
  return spec
}

export function buildTrace(spec) {
  const { values, insert } = spec
  const n = values.length
  const frames = []
  if (n === 0) {
    frames.push({ phase: 'done', pythonLine: 7, activeLine: L('if head is empty'), prev: null, cur: null, nodes: [], result: [insert],
      why: 'The loop stops here before it starts because there is no head. The new node is its own next, so the one-node cycle is complete.', message: 'The list is empty: the new node points to itself.' })
    return { input: spec, result: [insert], frames, head: null }
  }
  const nodes = values.map((value, id) => ({ id, value, next: null }))
  nodes.forEach((node, i) => { node.next = nodes[(i + 1) % n] })
  const head = nodes[0]
  const order = count => {
    const out = []
    let node = head
    for (let i = 0; i < count; i++) { out.push({ id: node.id, value: node.value }); node = node.next }
    return out
  }
  let prev = head
  let pivot = null
  do {
    const cur = prev.next
    const fits = (prev.value <= insert && insert <= cur.value) || (prev.value > cur.value && (insert >= prev.value || insert <= cur.value))
    const compare = { left: { label: `Insert ${insert} against`, value: prev.value }, right: { label: 'Next value', value: cur.value }, op: fits ? '<=' : '>',
      verdict: fits ? 'The insert fits in this gap, so the scan stops here.' : 'The insert does not fit in this gap, so the scan moves on.' }
    frames.push({ phase: 'scan', pythonLine: fits ? 18 : 17, activeLine: L('cur = prev.next'), prev: prev.id, cur: cur.id, nodes: order(n), result: null, fits, compare,
      why: fits ? `The gap from ${prev.value} to ${cur.value} holds ${insert}, so the new node goes here. The loop stops here because the gap was found.`
        : `${insert} is not in the gap from ${prev.value} to ${cur.value}, so the walk moves one node forward and checks again.`,
      message: fits ? `${insert} belongs between ${prev.value} and ${cur.value}.` : `${insert} does not belong between ${prev.value} and ${cur.value}; keep walking.` })
    if (fits) { pivot = prev; break }
    prev = cur
  } while (prev !== head)
  if (pivot === null) frames.push({ phase: 'scan', pythonLine: 17, activeLine: L('while'), prev: head.id, cur: head.next.id, nodes: order(n), result: null, fits: false,
    why: `The loop stops here because the walk came back to the head without a fitting gap. ${insert} is a new minimum or maximum, so it goes after the wrap point.`, message: `No gap fits ${insert}; it belongs at the wrap point after the head.` })
  // If nothing fits, the value is a new maximum or minimum: place it after the wrap point (the head works when all values are equal).
  const at = pivot ?? head
  at.next = { id: n, value: insert, next: at.next }
  const result = order(n + 1).map(item => item.value)
  frames.push({ phase: 'insert', pythonLine: 23, activeLine: L('link a new node holding insert'), prev: at.id, cur: at.next.id, nodes: order(n + 1), result: null, fits: true,
    why: `${insert} is linked after ${at.value}, so its next pointer takes over the old link. The head stays where it was.`, message: `Insert ${insert} after ${at.value}. The head stays where it was.` })
  frames.push({ phase: 'done', pythonLine: 29, activeLine: L('return head'), prev: null, cur: null, nodes: order(n + 1), result,
    why: `The loop stops here because the new node is linked in. Reading the cycle from the head gives ${result.join(', ')}.`, message: `Read the cycle from the head: ${result.join(', ')}.` })
  return { input: spec, result, frames, head: head.id }
}

export const code = `function insertIntoCircularList(head, insert) {
  if (head === null) { // if head is empty, make a new node that points to itself
    const node = { val: insert, next: null }
    node.next = node
    return node
  }
  let prev = head
  do {
    const cur = prev.next // cur = prev.next
    const fits = (prev.val <= insert && insert <= cur.val) || (prev.val > cur.val && (insert >= prev.val || insert <= cur.val))
    if (fits) break // insert belongs between prev and cur, or across the wrap
    prev = cur
  } while (prev !== head)
  prev.next = { val: insert, next: prev.next } // link a new node holding insert after prev
  return head // return head
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `class Node:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def insert_into_circular_list(values, insert):
    if not values:
        node = Node(insert)
        node.next = node
        return [insert]
    nodes = [Node(v) for v in values]
    for i, node in enumerate(nodes):
        node.next = nodes[(i + 1) % len(nodes)]
    head = nodes[0]
    prev = head
    while True:
        cur = prev.next
        if prev.val <= insert <= cur.val or (prev.val > cur.val and (insert >= prev.val or insert <= cur.val)):
            break
        prev = cur
        if prev is head:
            break
    prev.next = Node(insert, prev.next)
    result = []
    node = head
    for _ in range(len(values) + 1):
        result.append(node.val)
        node = node.next
    return result`
