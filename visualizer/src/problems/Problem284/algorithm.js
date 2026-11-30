// Peeking Iterator: the wrapper keeps one element of look-ahead in `buffer`. peek reads the
// buffer, next returns it and refills from the underlying iterator, hasNext checks the buffer.

export const phases = [
  { id: 'init', label: 'Start', description: 'Pull the first underlying value into the buffer.' },
  { id: 'peek', label: 'peek', description: 'Return the buffered value without consuming it.' },
  { id: 'next', label: 'next', description: 'Save the buffered value to return, refill the buffer from the underlying iterator, then return the saved value.' },
  { id: 'hasNext', label: 'hasNext', description: 'The buffer is empty exactly when no value remains.' },
  { id: 'done', label: 'Complete', description: 'All requested operations have run.' },
]

// Official constraints: 1 <= nums.length <= 1000, 1 <= nums[i] <= 1000, at most 1000 calls,
// and peek or next is only called when a value remains. An empty list is accepted as a
// labelled boundary case outside the official range.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON in the form [[values], [operations]].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2 || !Array.isArray(parsed[0]) || !Array.isArray(parsed[1])) {
    throw new Error('Input must be [[values], [operations]].')
  }
  const [values, ops] = parsed
  if (values.length > 1000) throw new Error('At most 1000 values.')
  for (const value of values) {
    if (!Number.isInteger(value) || value < 1 || value > 1000) throw new Error('Every value must be an integer from 1 to 1000.')
  }
  if (ops.length < 1 || ops.length > 1000) throw new Error('Operations must be 1 to 1000 calls.')
  let pointer = 0
  for (const op of ops) {
    if (!['peek', 'next', 'hasNext'].includes(op)) throw new Error(`Unknown operation "${op}". Use peek, next or hasNext.`)
    if (op === 'hasNext') continue
    if (pointer >= values.length) throw new Error(`${op} is called when no value remains.`)
    if (op === 'next') pointer++
  }
  return { values, ops }
}

// Trace of the wrapper. Each frame records the buffer, how many values were pulled from the
// underlying iterator, and the outputs so far.
export function buildTrace({ values, ops }) {
  const frames = []
  const output = []
  let pulled = 0
  const pull = () => (pulled < values.length ? values[pulled++] : null)
  let buffer = pull()
  const push = fields => frames.push({ opIndex: -1, op: null, pulled, buffer, output: [...output], ...fields })
  const show = value => (value === null ? 'end' : value)

  push({ phase: 'init', activeLine: 2, why: `We keep one value ahead, so peek and hasNext can answer without pulling. The first underlying value is ${show(buffer)}, so it goes into the buffer now.`, compare: null, message: `Preload the buffer with ${show(buffer)}.` })
  ops.forEach((op, opIndex) => {
    if (op === 'peek') {
      output.push(buffer)
      push({ phase: 'peek', activeLine: 4, opIndex, op, why: `peek only reads the buffer, which holds ${buffer}. Nothing is pulled from the iterator, so the next call still sees ${buffer}.`, compare: null, message: `peek returns ${buffer} and leaves the buffer unchanged.` })
    } else if (op === 'next') {
      const value = buffer
      push({ phase: 'next', activeLine: 6, opIndex, op, why: `next must return ${value}, but the underlying iterator has already moved past it. Save ${value} first, then refill the buffer.`, compare: null, message: `next saves ${value} to return.` })
      buffer = pull()
      output.push(value)
      push({ phase: 'next', activeLine: 8, opIndex, op, why: `The refill reads the next underlying value, so the buffer now holds ${show(buffer)}. The saved ${value} is the answer for this call.`, compare: null, message: `Refill the buffer with ${show(buffer)}; next returns ${value}.` })
    } else {
      output.push(buffer !== null)
      push({ phase: 'hasNext', activeLine: 10, opIndex, op, why: `hasNext asks whether the buffer holds a value. ${buffer !== null ? `It holds ${buffer}, so a value remains.` : 'It is empty, so no value remains.'}`,
        compare: { left: { label: 'Buffer', value: buffer === null ? 'NONE' : buffer }, right: { label: 'End marker', value: 'NONE' }, op: buffer !== null ? '≠' : '=', verdict: buffer !== null ? 'So hasNext returns true.' : 'So hasNext returns false.' },
        message: `hasNext returns ${buffer !== null}.` })
    }
  })
  push({ phase: 'done', activeLine: 1, opIndex: ops.length, why: `The loop stops here because all ${ops.length} requested operations have run. The outputs so far are the answer.`, compare: null, message: 'All requested operations are complete.' })
  return { input: { values, ops }, result: [...output], frames }
}

export const code = [
  'CLASS PeekingIterator',
  '  CONSTRUCTOR(iterator): store iterator, buffer ← next(iterator) or NONE',
  '  FUNCTION peek()',
  '    RETURN buffer',
  '  FUNCTION next()',
  '    value ← buffer',
  '    buffer ← next(iterator) or NONE',
  '    RETURN value',
  '  FUNCTION hasNext()',
  '    RETURN buffer ≠ NONE',
]

export const python = `class PeekingIterator:
    def __init__(self, iterator):
        self.iterator = iterator
        self.buffer = next(self.iterator, None)
    def peek(self):
        return self.buffer
    def next(self):
        value = self.buffer
        self.buffer = next(self.iterator, None)
        return value
    def hasNext(self):
        return self.buffer is not None`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11, 10: 12 }
