// Two-queue stack: after every push, the older items are re-queued behind the new one,
// so the queue front always holds the most recent value (the stack top).

export const phases = [
  { id: 'init', label: 'Start', description: 'Both queues are empty. q1 will hold the stack, with its front as the top.' },
  { id: 'enqueue', label: 'Enqueue new value', description: 'push(x) first puts x at the back of the scratch queue q2.' },
  { id: 'transfer', label: 'Re-queue older values', description: 'Move every value from q1 to q2 behind x, so x comes out first.' },
  { id: 'swap', label: 'Swap queues', description: 'q2 now holds the stack in order. Swap the names so q1 is the stack again.' },
  { id: 'query', label: 'Pop, top or empty', description: 'These calls read only the front of q1, which is the top of the stack.' },
  { id: 'done', label: 'Complete', description: 'Every call has run; the outputs list shows each result in order.' },
]

const OPERATIONS = { push: 'push', pop: 'pop', top: 'top', peek: 'top', empty: 'empty' }

// Official rules: 1 <= x <= 9, at most 100 calls, and every pop or top is on a non-empty stack.
// Deviation (reported): the authored preset "Interleaved writes and removals" pushes 12 and 16, so the
// parser accepts any positive 32-bit integer for x. The 1..9 rule is not enforced here.
export function parseInput(text) {
  let ops
  try {
    ops = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of calls, for example [["push", 4], ["top"], ["pop"]].')
  }
  if (!Array.isArray(ops) || ops.length === 0) throw new Error('Enter at least one call.')
  if (ops.length > 100) throw new Error('At most 100 calls are allowed.')
  const canonical = []
  const model = []
  ops.forEach((op, index) => {
    if (!Array.isArray(op) || typeof OPERATIONS[op[0]] !== 'string') {
      throw new Error(`Call ${index + 1} must be push, pop, top, peek or empty.`)
    }
    const name = OPERATIONS[op[0]]
    if (name === 'push') {
      if (!Number.isInteger(op[1]) || op[1] < 1 || op[1] > 2147483647) throw new Error(`Call ${index + 1}: push needs a positive 32-bit integer.`)
      model.push(op[1])
      canonical.push(['push', op[1]])
    } else {
      if (name !== 'empty' && model.length === 0) throw new Error(`Call ${index + 1}: ${op[0]} needs a non-empty stack.`)
      if (name === 'pop') model.pop()
      canonical.push([name])
    }
  })
  return canonical
}

// Pseudocode in the scene is the MyStack class below; the trace replays it on two real arrays.
export function buildTrace(ops) {
  const frames = []
  let q1 = []
  let q2 = []
  const outputs = []
  const snap = (phase, activeLine, message, call, name, value) =>
    frames.push({ phase, activeLine, message, call, name, value, q1: [...q1], q2: [...q2], outputs: [...outputs] })

  snap('init', 2, 'Both queues are empty.', -1, null, null)
  ops.forEach((op, call) => {
    const [name, x] = op
    if (name === 'push') {
      q2.push(x)
      snap('enqueue', 5, `push ${x}: enqueue ${x} at the back of q2.`, call, name, x)
      while (q1.length > 0) {
        const moved = q1.shift()
        q2.push(moved)
        snap('transfer', 7, `Re-queue ${moved} from q1 to q2 behind ${x}.`, call, name, x)
      }
      // q1 is empty after the transfer, so swapping leaves an empty scratch queue in q2.
      ;[q1, q2] = [q2, q1]
      outputs.push(null)
      snap('swap', 8, `Swap: q1 now holds the stack with ${x} at the front.`, call, name, x)
    } else if (name === 'pop') {
      const value = q1.shift()
      outputs.push(value)
      snap('query', 10, `pop removes ${value} from the front of q1.`, call, name, value)
    } else if (name === 'top') {
      const value = q1[0]
      outputs.push(value)
      snap('query', 12, `top reads ${value} at the front of q1 without removing it.`, call, name, value)
    } else {
      const value = q1.length === 0
      outputs.push(value)
      snap('query', 14, `empty: q1 has ${q1.length} value(s), so the answer is ${value}.`, call, name, value)
    }
  })
  snap('done', 14, `All ${ops.length} calls done.`, ops.length, null, null)
  return { input: ops, result: outputs, frames }
}

export const code = [
  'CLASS MyStack',
  '  q1 ← empty queue (the stack; its front is the top)',
  '  q2 ← empty queue (scratch space)',
  '  FUNCTION push(x)',
  '    ENQUEUE x INTO q2',
  '    WHILE q1 is not empty DO',
  '      ENQUEUE DEQUEUE(q1) INTO q2',
  '    SWAP q1 AND q2',
  '  FUNCTION pop()',
  '    RETURN DEQUEUE(q1)',
  '  FUNCTION top()',
  '    RETURN FRONT(q1)',
  '  FUNCTION empty()',
  '    RETURN q1 is empty',
]

export const python = `from collections import deque

class MyStack:
    def __init__(self):
        self.q1 = deque()
        self.q2 = deque()

    def push(self, x):
        self.q2.append(x)
        while self.q1:
            self.q2.append(self.q1.popleft())
        self.q1, self.q2 = self.q2, self.q1

    def pop(self):
        return self.q1.popleft()

    def top(self):
        return self.q1[0]

    def empty(self):
        return len(self.q1) == 0`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 5, 3: 6, 4: 8, 5: 9, 6: 10, 7: 11, 8: 12, 9: 14, 10: 15, 11: 17, 12: 18, 13: 20, 14: 21 }
