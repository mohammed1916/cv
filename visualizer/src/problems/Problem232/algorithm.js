// A FIFO queue from two LIFO stacks. Pushes go onto an inbox stack. Pops and peeks
// read from an outbox stack; the inbox is poured into the outbox only when the outbox
// is empty, so each element moves at most once from inbox to outbox and the front
// element is always on top of the outbox.

export const phases = [
  { id: 'init', label: 'Start', description: 'Both stacks are empty, so the queue is empty.' },
  { id: 'push', label: 'Push', description: 'Add the value to the top of the inbox stack. The outbox is not touched.' },
  { id: 'transfer', label: 'Transfer', description: 'Move inbox items one by one onto the outbox, but only when the outbox is empty.' },
  { id: 'pop', label: 'Pop', description: 'After the transfer check, remove the top of the outbox: this is the oldest value.' },
  { id: 'peek', label: 'Peek', description: 'After the transfer check, read the top of the outbox without removing it.' },
  { id: 'empty', label: 'Empty check', description: 'The queue is empty only when both stacks are empty.' },
]

// Authored input format: a JSON array of operations, e.g. [["push", 4], ["pop"], ["empty"]].
// The count and value limits are parse-time checks; they are not verified against the statement archive.
export function parseInput(text) {
  let ops
  try {
    ops = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of operations, for example [["push", 4], ["pop"], ["empty"]].')
  }
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 100) throw new Error('Use between 1 and 100 operations.')
  let size = 0
  ops.forEach((op, index) => {
    if (!Array.isArray(op) || typeof op[0] !== 'string') throw new Error(`Operation ${index + 1} must be an array starting with its name.`)
    const [name, value] = op
    if (name === 'push') {
      if (op.length !== 2) throw new Error(`Operation ${index + 1}: push takes exactly one integer.`)
      if (!Number.isInteger(value) || Math.abs(value) > 2147483647) throw new Error(`Operation ${index + 1}: push needs a 32-bit integer.`)
      size += 1
    } else if (name === 'pop' || name === 'peek') {
      if (op.length !== 1) throw new Error(`Operation ${index + 1}: ${name} takes no value.`)
      if (size === 0) throw new Error(`Operation ${index + 1}: ${name} needs a non-empty queue.`)
      if (name === 'pop') size -= 1
    } else if (name === 'empty') {
      if (op.length !== 1) throw new Error(`Operation ${index + 1}: empty takes no value.`)
    } else {
      throw new Error(`Operation ${index + 1}: unknown operation "${name}".`)
    }
  })
  return ops
}

export function buildTrace(ops) {
  const frames = []
  const inbox = []
  const outbox = []
  const answers = []
  const front = () => (outbox.length > 0 ? outbox[outbox.length - 1] : inbox.length > 0 ? inbox[0] : null)
  const push = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message,
    op: null, opIndex: -1,
    inbox: [...inbox], outbox: [...outbox], front: front(), answers: [...answers],
    moved: null, answer: null,
    ...extra,
  })

  push('init', 2, 'Both stacks start empty, so the queue is empty.', {
    why: `We do this step and repeat it until every operation has run. Both stacks are empty, so the queue has no values and no front.`,
  })
  ops.forEach((op, opIndex) => {
    const [name, value] = op
    const tag = { op: name === 'push' ? `push(${value})` : name, opIndex }
    if (name === 'push') {
      inbox.push(value)
      answers.push(null)
      push('push', 4, `push(${value}): ${value} goes on top of the inbox.`, {
        ...tag,
        why: `push(${value}) adds ${value} at the back of the queue. New values wait in the inbox, which now holds ${inbox.length} value${inbox.length === 1 ? '' : 's'}, with ${value} on top.`,
      })
    } else if (name === 'pop' || name === 'peek') {
      if (outbox.length === 0) {
        push('transfer', 6, 'The outbox is empty, so move the inbox into it.', {
          ...tag,
          why: `The outbox holds ${outbox.length} values, so the check "outbox is empty" is true. The front of the queue must be on top of the outbox, so the ${inbox.length} inbox values move across now.`,
          compare: { left: { label: 'Outbox size', value: outbox.length }, right: { label: 'Empty size', value: 0 }, op: '=', verdict: 'Empty, so the inbox moves into the outbox.' },
        })
        while (inbox.length > 0) {
          const moved = inbox.pop()
          outbox.push(moved)
          const stops = inbox.length === 0
          push('transfer', 7, `Move ${moved} from the inbox top to the outbox top.`, {
            ...tag,
            moved,
            why: stops
              ? `${moved} was the last value in the inbox, the oldest one. Moving it onto the outbox reverses the order, so it is now on top. The loop stops here because the inbox is empty.`
              : `${moved} is the newest value still in the inbox. Moving it onto the outbox reverses the order, so it lands below the older values that cross later.`,
            compare: { left: { label: 'Inbox size', value: inbox.length }, right: { label: 'Empty size', value: 0 }, op: stops ? '=' : '>', verdict: stops ? 'Empty, so the transfer loop stops.' : 'Not empty, so the loop moves the next value.' },
          })
        }
      } else {
        push('transfer', 6, 'The outbox still holds items, so leave it alone: the front is already on top.', {
          ...tag,
          why: `The outbox still holds ${outbox.length} value${outbox.length === 1 ? '' : 's'}, and its top, ${outbox[outbox.length - 1]}, is the oldest value. Moving the inbox now would put newer values in front of it, so the transfer is skipped.`,
          compare: { left: { label: 'Outbox size', value: outbox.length }, right: { label: 'Empty size', value: 0 }, op: '>', verdict: 'Not empty, so the transfer is skipped.' },
        })
      }
      if (name === 'pop') {
        const answer = outbox.pop()
        answers.push(answer)
        push('pop', 9, `pop(): removes ${answer}, the oldest value.`, {
          ...tag,
          answer,
          why: `pop removes the top of the outbox, which is ${answer}, the value that entered the queue first. ${outbox.length} value${outbox.length === 1 ? '' : 's'} remain in the outbox.`,
        })
      } else {
        const answer = outbox[outbox.length - 1]
        answers.push(answer)
        push('peek', 11, `peek(): reads ${answer} without removing it.`, {
          ...tag,
          answer,
          why: `peek reads the top of the outbox, ${answer}, the front of the queue. It does not change either stack, so the outbox still holds ${outbox.length} values.`,
        })
      }
    } else {
      const answer = inbox.length === 0 && outbox.length === 0
      answers.push(answer)
      const held = inbox.length + outbox.length
      push('empty', 13, `empty(): ${answer ? 'both stacks are empty, so true.' : 'at least one stack holds a value, so false.'}`, {
        ...tag,
        answer,
        why: `empty checks both stacks. The inbox holds ${inbox.length} and the outbox holds ${outbox.length}, so the queue holds ${held} value${held === 1 ? '' : 's'}.`,
        compare: { left: { label: 'Values held', value: held }, right: { label: 'Empty size', value: 0 }, op: held === 0 ? '=' : '>', verdict: held === 0 ? 'Nothing is held, so the queue is empty.' : 'Something is held, so the queue is not empty.' },
      })
    }
  })
  return { input: ops, result: [...answers], frames }
}

export const code = [
  'CLASS MyQueue',
  '  inbox ← empty stack, outbox ← empty stack',
  'FUNCTION push(x)',
  '  PUSH x ONTO inbox',
  'FUNCTION transfer()',
  '  IF outbox is empty THEN',
  '    WHILE inbox is not empty: PUSH POP(inbox) ONTO outbox',
  'FUNCTION pop()',
  '  transfer(), then RETURN POP(outbox)',
  'FUNCTION peek()',
  '  transfer(), then RETURN TOP(outbox)',
  'FUNCTION empty()',
  '  RETURN inbox and outbox are both empty',
]

export const python = `class MyQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []
    def push(self, x):
        self.inbox.append(x)
    def _transfer(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
    def pop(self):
        self._transfer()
        return self.outbox.pop()
    def peek(self):
        self._transfer()
        return self.outbox[-1]
    def empty(self):
        return not self.inbox and not self.outbox`

// Pseudocode line -> Python line, for every line a frame can highlight.
export const pythonLineMap = { 1: 1, 2: 3, 3: 5, 4: 6, 5: 7, 6: 8, 7: 10, 8: 11, 9: 13, 10: 14, 11: 16, 12: 17, 13: 18 }
