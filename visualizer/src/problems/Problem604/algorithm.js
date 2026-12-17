export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(typeof input.compressedString === 'string' && /^(?:[A-Za-z][1-9][0-9]*)+$/.test(input.compressedString) && input.compressedString.length <= 150, 'Use letter/positive-count runs, at most 150 encoded characters.')
  need([...input.compressedString.matchAll(/\d+/g)].every(m => Number(m[0]) <= 1000000000), 'Each run count must be at most one billion.')
  need(Array.isArray(input.operations) && input.operations.length >= 1 && input.operations.length <= 80 && input.operations.every(op => op === 'next' || op === 'hasNext'), 'Use 1-80 next or hasNext operations.')
  return input
}

export function buildTrace(input) {
  const text = input.compressedString
  const sequence = text.split('')
  const answer = []
  const marks = {}
  const log = []
  let cursor = 0, remaining = 0, current = ''
  let runSpan = null // [first, last] positions of the run currently being consumed
  const frames = []
  const state = () => ({ cursor, copiesLeft: remaining, letter: current || 'none' })
  const snap = (phase, message, activeLine, extra = {}) => frames.push({
    sequence, index: Math.min(cursor, text.length - 1), marks: { ...marks }, ...(runSpan ? { window: runSpan } : {}), output: [...answer], outputIndex: answer.length ? answer.length - 1 : undefined,
    table: log.map(r => [...r]), tableHeaders: ['#', 'Call', 'Returned'], tableCaption: 'Calls so far', metrics: state(), ...extra, message, phase, activeLine,
  })
  snap('start', `The string is never expanded. The iterator holds only a cursor into "${text}", the current letter and how many copies of it remain.`, 1)
  input.operations.forEach((op, i) => {
    if (op === 'hasNext') {
      const result = remaining > 0 || cursor < text.length
      answer.push(result)
      log.push([i + 1, 'hasNext', result])
      snap('inspect', result ? (remaining > 0 ? `hasNext: ${remaining} cop${remaining === 1 ? 'y' : 'ies'} of "${current}" remain, so true. Nothing is consumed.` : `hasNext: the current run is used up but the cursor (${cursor}) is before the end, so another run remains: true.`)
        : 'hasNext: no copies remain and the cursor is at the end: false.', 6, { metrics: { ...state(), result } })
      return
    }
    if (remaining === 0 && cursor === text.length) {
      answer.push(' ')
      log.push([i + 1, 'next', '" " (exhausted)'])
      snap('update', 'next: nothing remains, so return a single space and leave the state unchanged.', 3, { metrics: { ...state(), result: ' ' } })
      return
    }
    if (remaining === 0) {
      const letterAt = cursor
      current = text[cursor++]
      const start = cursor
      while (cursor < text.length && /\d/.test(text[cursor])) cursor++
      remaining = Number(text.slice(start, cursor))
      runSpan = [letterAt, cursor - 1]
      for (let p = 0; p < text.length; p++) delete marks[p]
      marks[letterAt] = 'letter'
      for (let p = start; p < cursor; p++) marks[p] = 'count'
      snap('inspect', `next: no copies left, so load the next run lazily. Letter "${current}", then the whole decimal count ${remaining} (${cursor - start} digit${cursor - start === 1 ? '' : 's'}).`, 4, { index: letterAt })
    }
    remaining--
    answer.push(current)
    log.push([i + 1, 'next', current])
    snap('update', `next: return one "${current}" and decrement the count to ${remaining}.`, 5, { metrics: { ...state(), result: current } })
  })
  frames.push({ sequence, index: Math.min(cursor, text.length - 1), marks: { ...marks }, ...(runSpan ? { window: runSpan } : {}), output: [...answer], outputIndex: answer.length - 1, table: log.map(r => [...r]), tableHeaders: ['#', 'Call', 'Returned'], tableCaption: 'Calls', metrics: state(), result: answer, message: `All ${answer.length} calls answered without ever expanding the string.`, phase: 'done', activeLine: 7 })
  return { input, result: answer, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Read a run-length encoded string one character at a time without expanding it."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "Keep a cursor into the encoded text and a remaining count for the current character. Load a new run only after the previous count reaches zero. Exhausted next calls return one space; hasNext never consumes a character."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "Keep a cursor into the encoded text and a remaining count for the current character. Load a new run only after the previous count reaches zero. Exhausted next calls return one space; hasNext never consumes a character."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Read a run-length encoded string one character at a time without expanding it."
  }
]
export const code = [
  'cursor = 0; remaining = 0; letter = ""',
  'next():',
  '    if remaining == 0 and cursor at end: return " "',
  '    if remaining == 0: read letter and full count at cursor',
  '    remaining -= 1; return letter',
  'hasNext():',
  '    return remaining > 0 or cursor < len(text)',
].map((text, i) => ({ line: i + 1, text }))

export const python = "class StringIterator:\n    def __init__(self, compressedString):\n        self.text = compressedString\n        self.cursor, self.remaining, self.character = 0, 0, ''\n\n    def next(self):\n        if not self.hasNext():\n            return ' '\n        if self.remaining == 0:\n            self.character = self.text[self.cursor]\n            self.cursor += 1\n            start = self.cursor\n            while self.cursor < len(self.text) and self.text[self.cursor].isdigit():\n                self.cursor += 1\n            self.remaining = int(self.text[start:self.cursor])\n        self.remaining -= 1  # step: next\n        return self.character\n\n    def hasNext(self):\n        return self.remaining > 0 or self.cursor < len(self.text)  # step: hasNext\n\ndef simulateIterator(compressedString, operations):\n    iterator = StringIterator(compressedString)\n    return [getattr(iterator, operation)() for operation in operations]  # step: return"
