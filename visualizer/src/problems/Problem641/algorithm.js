export function parseInput(text) {
  const data = JSON.parse(text)
  const { k, ops } = data ?? {}
  if (!Number.isInteger(k) || k < 1 || k > 1000) throw new Error('k must be an integer from 1 to 1,000.')
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 3000) throw new Error('ops must be a list of 1–3,000 operations.')
  const names = ['insertFront', 'insertLast', 'deleteFront', 'deleteLast', 'getFront', 'getRear', 'isEmpty', 'isFull']
  for (const [name, value] of ops) {
    if (!names.includes(name)) throw new Error(`Unknown operation ${name}.`)
    if (name.startsWith('insert') && (!Number.isInteger(value) || Math.abs(value) > 1000)) throw new Error('Insert operations need an integer value with |value| ≤ 1000.')
  }
  return { k, ops }
}

// Ring buffer where both ends move: front index moves backward on insertFront.
export function buildTrace({ k, ops }) {
  const slots = Array(k).fill(null)
  let head = 0, size = 0
  const results = []
  const frames = [{ phase: 'start', op: -1, slots: [...slots], head, size, k, activeLine: L('const slots = Array(k)'), pythonLine: 2,
    why: `We do this step and repeat it until every operation has run. Here the ring has ${k} empty slots, the head is at 0 and the size is 0, so each operation will move or read one end.`, compare: null,
    message: `Create a ring of ${k} slots.` }]
  ops.forEach(([name, value], op) => {
    let returned
    let phase = 'query'
    const sizeBefore = size, headBefore = head
    if (name === 'insertFront') {
      phase = 'write'
      if (size === k) returned = false
      else { head = (head - 1 + k) % k; slots[head] = value; size++; returned = true }
    } else if (name === 'insertLast') {
      phase = 'write'
      if (size === k) returned = false
      else { slots[(head + size) % k] = value; size++; returned = true }
    } else if (name === 'deleteFront') {
      phase = 'read'
      if (size === 0) returned = false
      else { slots[head] = null; head = (head + 1) % k; size--; returned = true }
    } else if (name === 'deleteLast') {
      phase = 'read'
      if (size === 0) returned = false
      else { slots[(head + size - 1) % k] = null; size--; returned = true }
    } else if (name === 'getFront') returned = size ? slots[head] : -1
    else if (name === 'getRear') returned = size ? slots[(head + size - 1) % k] : -1
    else if (name === 'isEmpty') returned = size === 0
    else returned = size === k
    results.push(returned === undefined ? null : returned)
    frames.push({ phase, op, name, value, slots: [...slots], head, size, k, returned, activeLine: ACTIVE[name],
      pythonLine: pythonLineFor(name, returned),
      why: whyFor(name, value, { size, k, head, headBefore, sizeBefore, returned }),
      compare: compareFor(name, sizeBefore, k, returned),
      message: `${name}${name.startsWith('insert') ? `(${value})` : '()'} → ${String(returned)}.` })
  })
  frames.push({ phase: 'done', op: ops.length - 1, slots: [...slots], head, size, k, activeLine: L('return results'), pythonLine: 48,
    why: `The loop stops here because all ${ops.length} operations have run. The results list is returned.`, compare: null, message: `${ops.length} operations complete.` })
  return { input: { k, ops }, result: results, frames }
}

export const code = `function designCircularDeque(k, ops) {
  const slots = Array(k).fill(null)
  let head = 0
  let size = 0
  const results = []
  for (const [name, value] of ops) {
    if (name === 'insertFront') {
      if (size === k) results.push(false)
      else {
        head = (head - 1 + k) % k // move head back one
        slots[head] = value
        size++
        results.push(true)
      }
    } else if (name === 'insertLast') {
      if (size === k) results.push(false)
      else {
        slots[(head + size) % k] = value // write value after the last element
        size++
        results.push(true)
      }
    } else if (name === 'deleteFront') {
      if (size === 0) results.push(false)
      else {
        slots[head] = null // clear slot at head
        head = (head + 1) % k
        size--
        results.push(true)
      }
    } else if (name === 'deleteLast') {
      if (size === 0) results.push(false)
      else {
        slots[(head + size - 1) % k] = null // clear the last element's slot
        size--
        results.push(true)
      }
    } else if (name === 'getFront') results.push(size ? slots[head] : -1) // result = front value
    else if (name === 'getRear') results.push(size ? slots[(head + size - 1) % k] : -1) // result = rear value
    else if (name === 'isEmpty') results.push(size === 0) // result = size is 0
    else results.push(size === k) // result = size equals k
  }
  return results
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1
// Plain-words reason for one operation, built from that frame's own values.
function whyFor(name, value, { size, k, head, headBefore, sizeBefore, returned }) {
  if (name === 'insertFront') return returned
    ? `Insert ${value} at the front. The head moves back one slot, from ${headBefore} to ${head}, so the new value sits before the old front. Size is now ${size} of ${k}.`
    : `The ring is full (${sizeBefore} of ${k} used), so the front insert is refused and nothing moves.`
  if (name === 'insertLast') return returned
    ? `Insert ${value} after the last element, in slot ${(head + size - 1) % k}. Size is now ${size} of ${k}.`
    : `The ring is full (${sizeBefore} of ${k} used), so the back insert is refused and nothing moves.`
  if (name === 'deleteFront') return returned
    ? `Clear the front slot ${headBefore} and move the head forward to ${head}. Size drops to ${size}.`
    : 'The deque is empty, so there is no front element to remove.'
  if (name === 'deleteLast') return returned
    ? `Clear the last slot ${(head + size) % k} and shrink the size to ${size}.`
    : 'The deque is empty, so there is no back element to remove.'
  if (name === 'getFront') return size ? `The front is the slot at the head, index ${head}. It holds ${returned}.` : 'The deque is empty, so the front read returns -1.'
  if (name === 'getRear') return size ? `The last element sits at index ${(head + size - 1) % k}. It holds ${returned}.` : 'The deque is empty, so the rear read returns -1.'
  if (name === 'isEmpty') return `Check whether size ${size} is zero: ${String(returned)}.`
  return `Check whether size ${size} equals capacity ${k}: ${String(returned)}.`
}

// The two values an operation compares, with the verdict it reaches. Null when the operation compares nothing.
function compareFor(name, sizeBefore, k, returned) {
  if (name === 'insertFront' || name === 'insertLast') return { left: { label: 'Size', value: sizeBefore }, right: { label: 'Capacity k', value: k }, op: '=', verdict: returned ? 'Not full, so the value is stored.' : 'Full, so the value is refused.' }
  if (name === 'deleteFront' || name === 'deleteLast') return { left: { label: 'Size', value: sizeBefore }, right: { label: 'Empty', value: 0 }, op: '=', verdict: returned ? 'Not empty, so one element is removed.' : 'Empty, so nothing is removed.' }
  if (name === 'isEmpty') return { left: { label: 'Size', value: sizeBefore }, right: { label: 'Empty', value: 0 }, op: '=', verdict: `Result: ${String(returned)}.` }
  if (name === 'isFull') return { left: { label: 'Size', value: sizeBefore }, right: { label: 'Capacity k', value: k }, op: '=', verdict: `Result: ${String(returned)}.` }
  return null
}

// Python line (1-based index into `python` below) executed by an operation frame.
function pythonLineFor(name, returned) {
  const failed = returned === false
  if (name === 'insertFront') return failed ? 11 : 14   // result = False / slots[head] = value
  if (name === 'insertLast') return failed ? 19 : 21    // result = False / slots[(head + size) % k] = value
  if (name === 'deleteFront') return failed ? 26 : 28   // result = False / slots[head] = None
  if (name === 'deleteLast') return failed ? 34 : 36    // result = False / slots[(head + size - 1) % k] = None
  if (name === 'getFront') return 40
  if (name === 'getRear') return 42
  if (name === 'isEmpty') return 44
  return 46                                             // result = size == k
}
const ACTIVE = {
  insertFront: L('move head back one'), insertLast: L('write value after the last element'),
  deleteFront: L('clear slot at head'), deleteLast: L("clear the last element's slot"),
  getFront: L('result = front value'), getRear: L('result = rear value'),
  isEmpty: L('result = size is 0'), isFull: L('result = size equals k'),
}

export const python = `def design_circular_deque(k, ops):
    slots = [None] * k
    head = 0
    size = 0
    results = []
    for entry in ops:
        name = entry[0]
        value = entry[1] if len(entry) > 1 else None
        if name == 'insertFront':
            if size == k:
                result = False
            else:
                head = (head - 1) % k
                slots[head] = value
                size += 1
                result = True
        elif name == 'insertLast':
            if size == k:
                result = False
            else:
                slots[(head + size) % k] = value
                size += 1
                result = True
        elif name == 'deleteFront':
            if size == 0:
                result = False
            else:
                slots[head] = None
                head = (head + 1) % k
                size -= 1
                result = True
        elif name == 'deleteLast':
            if size == 0:
                result = False
            else:
                slots[(head + size - 1) % k] = None
                size -= 1
                result = True
        elif name == 'getFront':
            result = slots[head] if size else -1
        elif name == 'getRear':
            result = slots[(head + size - 1) % k] if size else -1
        elif name == 'isEmpty':
            result = size == 0
        else:
            result = size == k
        results.append(result)
    return results`
