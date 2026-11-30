// Each stack slot also stores the smallest value at or below it, so the minimum is always
// on top of the companion stack and every operation is O(1).
export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with two empty stacks: the values, and the minimum at each depth.' },
  { id: 'push_start', label: 'Push value', description: 'Append the value to the main stack.' },
  { id: 'push_min', label: 'Compute minimum', description: 'The new minimum is the value itself, or the smaller of the value and the minimum below it.' },
  { id: 'push_done', label: 'Store minimum', description: 'Append the computed minimum to the minimum stack, so it stays in step with the values.' },
  { id: 'pop', label: 'Pop', description: 'Remove the top from both stacks. The minimum below is already correct, so nothing else changes.' },
  { id: 'top', label: 'Read top', description: 'Return the value on top of the main stack without changing either stack.' },
  { id: 'get_min', label: 'Read minimum', description: 'Return the minimum stored on top of the minimum stack.' },
  { id: 'done', label: 'Complete', description: 'Every operation has been applied in order.' },
]

// Official constraints: values fit in a signed 32-bit integer, and pop, top and getMin are
// only called on a non-empty stack. Visual limit: the scene draws at most 60 operations.
const VISUAL_LIMIT = 60
const INT32_MIN = -(2 ** 31)
const INT32_MAX = 2 ** 31 - 1
const NAMES = { push: 'push', pop: 'pop', top: 'top', getMin: 'getMin', min: 'getMin' }

export function parseInput(text) {
  let raw
  try {
    raw = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of operations, for example [{"type":"push","val":3},{"type":"getMin"}].')
  }
  if (!Array.isArray(raw)) throw new Error('Enter a JSON array of operations.')
  if (raw.length > VISUAL_LIMIT) throw new Error(`Visual limit: the scene draws at most ${VISUAL_LIMIT} operations.`)
  let size = 0
  const ops = raw.map((entry, index) => {
    const type = NAMES[typeof entry === 'string' ? entry : entry?.type]
    if (!type) throw new Error(`Operation ${index + 1} must be push, pop, top or getMin.`)
    if (type === 'push') {
      const val = entry.val
      if (!Number.isInteger(val) || val < INT32_MIN || val > INT32_MAX) throw new Error(`Operation ${index + 1}: push needs an integer that fits in 32 bits.`)
      size += 1
      return { type, val }
    }
    if (size === 0) throw new Error(`Operation ${index + 1}: ${type === 'getMin' ? 'getMin' : type} needs a non-empty stack.`)
    if (type === 'pop') size -= 1
    return { type }
  })
  return ops
}

export const code = [
  'CLASS MinStack',
  '  stack ← empty list, minStack ← empty list',
  '  FUNCTION push(val)',
  '    APPEND val TO stack',
  '    m ← val, or min(val, top of minStack) when minStack is not empty',
  '    APPEND m TO minStack',
  '  FUNCTION pop()',
  '    REMOVE the top of stack and the top of minStack',
  '  FUNCTION top()',
  '    RETURN the top of stack',
  '  FUNCTION getMin()',
  '    RETURN the top of minStack',
]

export const python = `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        min_val = min(val, self.min_stack[-1]) if self.min_stack else val
        self.min_stack.append(min_val)

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return self.min_stack[-1]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 6, 4: 7, 5: 8, 6: 9, 7: 11, 8: 12, 9: 15, 10: 16, 11: 18, 12: 19 }

export function buildTrace(ops) {
  const stack = []
  const minStack = []
  const result = []
  const frames = []
  const WHY = {
    init: 'Two stacks stay in step, so the minimum is always available on top.',
    push_start: 'The value goes on the main stack first.',
    push_min: 'Keeping the smaller of the new value and the old minimum gives the minimum at this depth.',
    push_done: 'Storing the minimum here means it is ready for any later query.',
    pop: 'Removing the top of both stacks keeps the minimum below correct.',
    top: 'Reading the top does not change either stack.',
    get_min: 'The minimum stack holds the smallest value at the current depth.',
    done: 'The recorded results are the answers to the queries.',
  }
  const snap = fields => frames.push({
    stack: [...stack], minStack: [...minStack], op: null, opIndex: null, arg: null,
    minVal: null, returned: null, popped: [], compare: null, why: WHY[fields.phase], ...fields,
  })

  snap({ phase: 'init', activeLine: 2, message: 'Start with empty stacks.' })
  ops.forEach((op, opIndex) => {
    if (op.type === 'push') {
      const { val } = op
      snap({ phase: 'push_start', activeLine: 4, op: 'push', opIndex, arg: val, message: `push(${val}): append ${val} to the value stack.` })
      stack.push(val)
      const minVal = minStack.length === 0 ? val : Math.min(val, minStack[minStack.length - 1])
      const below = minStack.length ? minStack[minStack.length - 1] : null
      snap({ phase: 'push_min', activeLine: 5, op: 'push', opIndex, arg: val, minVal,
        compare: below === null ? null : { left: { label: 'New value', value: val }, right: { label: 'Minimum below', value: below }, op: val < below ? '<' : '>=', verdict: val < below ? 'The new value becomes the minimum.' : 'The old minimum stays.' },
        message: `push(${val}): the minimum at this depth is ${minVal}.` })
      minStack.push(minVal)
      snap({ phase: 'push_done', activeLine: 6, op: 'push', opIndex, arg: val, minVal, message: `push(${val}): append ${minVal} to the minimum stack.` })
    } else if (op.type === 'pop') {
      const removed = stack.pop()
      minStack.pop()
      snap({ phase: 'pop', activeLine: 8, op: 'pop', opIndex, popped: [{ name: 'top', value: removed }], message: `pop(): remove ${removed} from both stacks.` })
    } else if (op.type === 'top') {
      const value = stack[stack.length - 1]
      result.push(value)
      snap({ phase: 'top', activeLine: 10, op: 'top', opIndex, returned: value, message: `top() returns ${value}.` })
    } else {
      const value = minStack[minStack.length - 1]
      result.push(value)
      snap({ phase: 'get_min', activeLine: 12, op: 'getMin', opIndex, returned: value, message: `getMin() returns ${value}.` })
    }
  })
  snap({ phase: 'done', activeLine: 1, message: `All ${ops.length} operations are applied. Returned values: [${result.join(', ')}].` })
  return { input: ops, result, frames }
}
