export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Number.isInteger(input.capacity) || input.capacity < 1 || input.capacity > 5) throw new Error('capacity is an integer from 1 to 5.')
  if (!Array.isArray(input.ops) || input.ops.length < 1 || input.ops.length > 20) throw new Error('ops is a list of 1 to 20 calls.')
  for (const op of input.ops) {
    if (op[0] === 'enqueue' && Number.isInteger(op[1])) continue
    if (op[0] === 'dequeue' && op.length === 1) continue
    throw new Error('Use ["enqueue", value] or ["dequeue"].')
  }
  return input
}

// A blocked call is parked, not dropped: a full queue parks enqueues in arrival order, an empty queue parks dequeues.
// Each finished call frees room or supplies a value for the oldest parked call of the other kind.
export function buildTrace({ capacity, ops }) {
  const items = []
  const parkedEnq = []
  const parkedDeq = []
  const results = ops.map(() => null)
  let current = null
  const snap = () => ({ items: [...items], parkedEnq: parkedEnq.map(p => p.value), parkedEnqCalls: parkedEnq.map(p => p.call), parkedDeq: [...parkedDeq], call: current })
  const frames = [{ phase: 'start', pythonLine: PL('items = deque()'), activeLine: L('const items = []'), state: [], ...snap(), message: `Capacity is ${capacity}.`, why: `The queue holds nothing yet and can hold ${capacity} values. Each call is checked against that limit before it runs.` }]
  const push = (phase, key, pyKey, message, extra = {}) => frames.push({ phase, pythonLine: PL(pyKey), activeLine: L(key), state: [...items], ...snap(), message, ...extra })
  ops.forEach((op, call) => {
    current = call
    const label = `call ${call + 1}`
    if (op[0] === 'enqueue') {
      if (parkedDeq.length && items.length === 0) {
        const waiter = parkedDeq.shift()
        results[waiter] = op[1]
        push('enqueue', 'results[parkedDeq.shift()]', 'results[parked_deq.popleft()]', `${label}: enqueue ${op[1]} goes straight to the oldest waiting dequeue, which returns ${op[1]}.`, {
          why: `The queue is empty, but ${op[1]} does not need to be stored: a dequeue is already parked, so the value goes straight to it.`,
          compare: { left: { label: 'items in queue', value: items.length }, right: { label: 'empty size', value: 0 }, op: '=', verdict: 'The queue is empty, so the waiting dequeue takes the value.' } })
      } else if (items.length < capacity) {
        items.push(op[1])
        push('enqueue', 'items.push(op[1])', 'items.append(op[1])', `${label}: add ${op[1]} to the back.`, {
          why: `The queue had ${items.length - 1} of ${capacity} slots used, so there is room. ${op[1]} is stored at the back.`,
          compare: { left: { label: 'items before', value: items.length - 1 }, right: { label: 'capacity', value: capacity }, op: '<', verdict: 'There was room, so the value is stored.' } })
      } else {
        parkedEnq.push({ call, value: op[1] })
        push('blocked', 'parkedEnq.push', 'parked_enq.append', `${label}: enqueue ${op[1]} waits because the queue is full.`, {
          why: `The queue is at capacity, so this enqueue cannot store ${op[1]}. It is parked and stays here until a dequeue frees a slot.`,
          compare: { left: { label: 'items in queue', value: items.length }, right: { label: 'capacity', value: capacity }, op: '=', verdict: 'The queue is full, so this enqueue waits.' } })
      }
    } else if (items.length === 0) {
      parkedDeq.push(call)
      push('blocked', 'parkedDeq.push(call)', 'parked_deq.append', `${label}: dequeue waits because the queue is empty.`, {
          why: 'The queue has no item to return, so this dequeue is parked. It resumes when an enqueue adds an item.',
          compare: { left: { label: 'items in queue', value: items.length }, right: { label: 'items needed', value: 1 }, op: '<', verdict: 'Nothing is available, so this dequeue waits.' } })
    } else {
      const front = items.shift()
      results[call] = front
      push('dequeue', 'results[call] = items.shift()', 'results[call] = items.popleft()', `${label}: remove ${front} from the front.`, {
        why: `The queue had ${items.length + 1} item(s), so the dequeue can return the front value ${front}. Removing it frees a slot.`,
        compare: { left: { label: 'items before', value: items.length + 1 }, right: { label: 'items needed', value: 1 }, op: '>=', verdict: 'There was an item, so the front is removed.' } })
      if (parkedEnq.length) {
        const waiter = parkedEnq.shift()
        items.push(waiter.value)
        push('enqueue', 'items.push(parkedEnq.shift().value)','items.append(parked_enq.popleft()[1])', `The room frees the oldest waiting enqueue, which adds ${waiter.value} at the back.`, {
        why: `The dequeue just freed a slot, so the oldest parked enqueue of ${waiter.value} can now enter. This keeps calls in arrival order.`,
        compare: { left: { label: 'items before', value: items.length - 1 }, right: { label: 'capacity', value: capacity }, op: '<', verdict: 'Room appeared, so the waiting enqueue enters.' } })
      }
    }
  })
  for (const call of parkedDeq) results[call] = 'waiting'
  current = null
  frames.push({ phase: 'done', pythonLine: PL('return results'), activeLine: L('return results'), state: [...items], ...snap(), message: 'The schedule is finished. Calls still waiting at the end are marked waiting.', why: 'The loop stops here because every call in the schedule has been handled. Any call still parked has no later call to wake it, so it stays waiting.' })
  return { input: { capacity, ops }, result: results, frames }
}

export const code = [
  'function replay(capacity, ops) {',
  '  const items = []',
  '  const parkedEnq = []',
  '  const parkedDeq = []',
  '  const results = ops.map(() => null)',
  '  ops.forEach((op, call) => {',
  "    if (op[0] === 'enqueue') {",
  '      if (parkedDeq.length && items.length === 0) {',
  '        results[parkedDeq.shift()] = op[1]',
  '      } else if (items.length < capacity) {',
  '        items.push(op[1])',
  '      } else {',
  '        parkedEnq.push({ call, value: op[1] })',
  '      }',
  '    } else if (items.length === 0) {',
  '      parkedDeq.push(call)',
  '    } else {',
  '      results[call] = items.shift()',
  '      if (parkedEnq.length) items.push(parkedEnq.shift().value)',
  '    }',
  '  })',
  "  parkedDeq.forEach(call => { results[call] = 'waiting' })",
  '  return results',
  '}',
].map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque

def replay(capacity, ops):
    items = deque()
    parked_enq = deque()
    parked_deq = deque()
    results = [None] * len(ops)
    for call, op in enumerate(ops):
        if op[0] == "enqueue":
            if parked_deq and not items:
                results[parked_deq.popleft()] = op[1]
            elif len(items) < capacity:
                items.append(op[1])
            else:
                parked_enq.append((call, op[1]))
        else:
            if not items:
                parked_deq.append(call)
                continue
            results[call] = items.popleft()
            if parked_enq:
                items.append(parked_enq.popleft()[1])
    for call in parked_deq:
        results[call] = "waiting"
    return results
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
