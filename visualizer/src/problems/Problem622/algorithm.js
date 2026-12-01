const OPS = ['enQueue', 'deQueue', 'Front', 'Rear', 'isEmpty', 'isFull']

export function parseInput(text) {
  const data = JSON.parse(text)
  const { k, ops } = data ?? {}
  if (!Number.isInteger(k) || k < 1 || k > 1000) throw new Error('k must be an integer from 1 to 1,000.')
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 3000) throw new Error('ops must be a list of 1–3,000 operations.')
  for (const [name, value] of ops) {
    if (!OPS.includes(name)) throw new Error(`Unknown operation ${name}.`)
    if (name === 'enQueue' && (!Number.isInteger(value) || Math.abs(value) > 1000)) throw new Error('enQueue needs an integer value with |value| ≤ 1000.')
  }
  return { k, ops }
}

// Ring buffer: head is the front slot; size counts the stored values.
export function buildTrace({ k, ops }) {
  const slots = Array(k).fill(null)
  let head = 0, size = 0
  const results = []
  const frames = [{ phase: 'start', op: -1, slots: [...slots], head, size, k, returned: undefined, activeLine: L('const slots = Array(k)'), pythonLine: 2, message: `Create a ring buffer with ${k} slots.`,
    why: `The ring has ${k} empty slots, so head stays at 0 and size at 0.` }]
  ops.forEach(([name, value], op) => {
    let returned
    let phase = 'query'
    let why
    let compare
    if (name === 'enQueue') {
      phase = 'write'
      const full = size === k
      const tail = (head + size) % k
      compare = { left: { label: 'size', value: size }, right: { label: 'k', value: k }, op: '=', verdict: full ? 'The ring is full, so the value is refused.' : `A slot is free, so ${value} goes into slot ${tail}.` }
      why = full ? `All ${k} slots are taken, so there is no tail for ${value}.` : `The tail is (head + size) mod k = (${head} + ${size}) mod ${k} = ${tail}; writing ${value} there and growing size.`
      if (full) returned = false
      else { slots[tail] = value; size++; returned = true }
    } else if (name === 'deQueue') {
      phase = 'read'
      const empty = size === 0
      compare = { left: { label: 'size', value: size }, right: { label: 'zero', value: 0 }, op: '=', verdict: empty ? 'Nothing is stored, so there is nothing to remove.' : 'A value is stored, so the front is removed.' }
      why = empty ? 'The ring is empty, so there is no front value to remove.' : `Clear slot ${head} and move head to (${head} + 1) mod ${k} = ${(head + 1) % k}; the other values do not move.`
      if (empty) returned = false
      else { slots[head] = null; head = (head + 1) % k; size--; returned = true }
    } else if (name === 'Front') {
      returned = size ? slots[head] : -1
      why = size ? `The front is the value at head ${head}.` : 'The ring is empty, so Front returns -1.'
    } else if (name === 'Rear') {
      const tail = (head + size - 1) % k
      returned = size ? slots[tail] : -1
      why = size ? `The rear is the last stored slot, (head + size − 1) mod k = ${tail}.` : 'The ring is empty, so Rear returns -1.'
    } else if (name === 'isEmpty') {
      returned = size === 0
      compare = { left: { label: 'size', value: size }, right: { label: 'zero', value: 0 }, op: '=', verdict: returned ? 'The ring is empty.' : 'The ring holds at least one value.' }
      why = `Empty means size equals 0; size is ${size}.`
    } else {
      returned = size === k
      compare = { left: { label: 'size', value: size }, right: { label: 'k', value: k }, op: '=', verdict: returned ? 'Every slot is used.' : 'At least one slot is free.' }
      why = `Full means size equals k; size is ${size} out of ${k}.`
    }
    results.push(returned === undefined ? null : returned)
    frames.push({ phase, op, name, value, slots: [...slots], head, size, k, returned, activeLine: phase === 'write' ? L('slots[(head + size) % k] = value') : phase === 'read' ? L('head = (head + 1) % k') : L('answer Front'),
      pythonLine: pythonLineFor(name, returned),
      message: `${name}${name === 'enQueue' ? `(${value})` : '()'} → ${String(returned)}.`, why, compare })
  })
  frames.push({ phase: 'done', op: ops.length - 1, slots: [...slots], head, size, k, returned: undefined, activeLine: L('return results'), pythonLine: 31, message: `${ops.length} operations complete.`,
    why: `The loop has run out of operations, so it stops here and returns the ${results.length} recorded answers.` })
  return { input: { k, ops }, result: results, frames }
}

export const code = `function circularQueue(k, ops) {
  const slots = Array(k).fill(null)
  let head = 0
  let size = 0
  const results = []
  for (const [name, value] of ops) {
    if (name === 'enQueue') {
      if (size === k) results.push(false)
      else {
        slots[(head + size) % k] = value // write value into slot (head + size) mod k
        size++
        results.push(true)
      }
    } else if (name === 'deQueue') {
      if (size === 0) results.push(false)
      else {
        slots[head] = null
        head = (head + 1) % k // move head forward
        size--
        results.push(true)
      }
    } else if (name === 'Front') results.push(size ? slots[head] : -1) // answer Front
    else if (name === 'Rear') results.push(size ? slots[(head + size - 1) % k] : -1) // answer Rear
    else if (name === 'isEmpty') results.push(size === 0) // answer isEmpty
    else results.push(size === k) // answer isFull
  }
  return results
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

// Python line (1-based index into `python` below) executed by an operation frame.
function pythonLineFor(name, returned) {
  if (name === 'enQueue') return returned === false ? 10 : 12  // answers.append(False) / slots[...] = value
  if (name === 'deQueue') return returned === false ? 17 : 20  // answers.append(False) / head = (head + 1) % k
  if (name === 'Front') return 24                              // answers.append(slots[head] ...)
  if (name === 'Rear') return 26                               // answers.append(slots[(head + size - 1) % k] ...)
  if (name === 'isEmpty') return 28                            // answers.append(size == 0)
  return 30                                                    // answers.append(size == k)
}

export const python = `def circular_queue(k, ops):
    slots = [None] * k
    head = 0
    size = 0
    answers = []
    for operation in ops:
        name = operation[0]
        if name == 'enQueue':
            if size == k:
                answers.append(False)
            else:
                slots[(head + size) % k] = operation[1]
                size += 1
                answers.append(True)
        elif name == 'deQueue':
            if size == 0:
                answers.append(False)
            else:
                slots[head] = None
                head = (head + 1) % k
                size -= 1
                answers.append(True)
        elif name == 'Front':
            answers.append(slots[head] if size else -1)
        elif name == 'Rear':
            answers.append(slots[(head + size - 1) % k] if size else -1)
        elif name == 'isEmpty':
            answers.append(size == 0)
        else:
            answers.append(size == k)
    return answers`
