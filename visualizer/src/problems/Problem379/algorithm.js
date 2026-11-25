// Design Phone Directory: hand out free numbers, check availability, take numbers back.
// State: inUse flags, a stack of released numbers (reused first, last in first out),
// and nextFresh, the smallest number never handed out yet. Free = not in use.

export const phases = [
  { id: 'init', label: 'Start', description: 'Every number is free: no flags are set, the released stack is empty and nothing is fresh-allocated yet.' },
  { id: 'reuse', label: 'Reuse released', description: 'A released number exists, so take the most recently released one first.' },
  { id: 'fresh', label: 'Fresh number', description: 'No released number is waiting, so hand out the next never-used number.' },
  { id: 'exhausted', label: 'Exhausted', description: 'Every number is in use, so get returns -1.' },
  { id: 'check', label: 'Check', description: 'A number is available exactly when it is in range and not in use.' },
  { id: 'release', label: 'Release', description: 'Only a number that is currently in use can be released; releasing a free number changes nothing.' },
  { id: 'done', label: 'Done', description: 'All operations have been applied.' },
]

// Official constraints (unverified against local-reference: no raw statement is cached for 379):
// 1 <= maxNumbers <= 10^4, 0 <= number < maxNumbers, and at most 2 * 10^4 calls.
// Visual limit (not an official rule): maxNumbers <= 100 and operations <= 200.
const VISUAL_MAX_NUMBERS = 100
const VISUAL_MAX_OPS = 200
const TYPES = new Set(['get', 'check', 'release'])

export function parseInput(text) {
  let parsed
  try { parsed = JSON.parse(String(text ?? '')) } catch { throw new Error('Input must be JSON like {"maxNumbers":3,"operations":[{"type":"get"}]}.') }
  const { maxNumbers, operations } = parsed ?? {}
  if (!Number.isInteger(maxNumbers) || maxNumbers < 1 || maxNumbers > 10000) throw new Error('maxNumbers must be an integer from 1 to 10000.')
  if (!Array.isArray(operations)) throw new Error('operations must be an array.')
  if (operations.length > 20000) throw new Error('At most 20000 operations are allowed.')
  for (const op of operations) {
    if (!TYPES.has(op?.type)) throw new Error('Each operation type must be get, check or release.')
    if (op.type !== 'get' && (!Number.isInteger(op.number) || op.number < 0 || op.number >= maxNumbers)) {
      throw new Error(`${op.type} needs a number from 0 to ${maxNumbers - 1}.`)
    }
  }
  if (maxNumbers > VISUAL_MAX_NUMBERS || operations.length > VISUAL_MAX_OPS) {
    throw new Error(`Visual limit: this visualizer traces up to ${VISUAL_MAX_NUMBERS} numbers and ${VISUAL_MAX_OPS} operations. The solver itself accepts the full range.`)
  }
  return { maxNumbers, operations: operations.map(op => ({ ...op })) }
}

export function buildTrace({ maxNumbers, operations }) {
  const inUse = Array(maxNumbers).fill(false)
  const released = []
  let nextFresh = 0
  const outputs = []
  const frames = []
  const snap = fields => frames.push({ ...fields, inUse: [...inUse], released: [...released], nextFresh, maxNumbers })

  snap({ phase: 'init', op: null, opIndex: -1, number: null, output: null, activeLine: 2, message: `Create ${maxNumbers} numbers, all free.` })

  operations.forEach((op, opIndex) => {
    if (op.type === 'get') {
      snap({ phase: 'check', op, opIndex, number: null, output: null, activeLine: 4, message: 'get(): choose a free number.' })
      let number
      if (released.length > 0) {
        number = released.pop()
        snap({ phase: 'reuse', op, opIndex, number, output: null, activeLine: 4, message: `Released stack is not empty: reuse ${number}.` })
      } else if (nextFresh < maxNumbers) {
        number = nextFresh++
        snap({ phase: 'fresh', op, opIndex, number, output: null, activeLine: 5, message: `No released numbers: hand out fresh number ${number}.` })
      } else {
        outputs.push(-1)
        snap({ phase: 'exhausted', op, opIndex, number: null, output: -1, activeLine: 6, message: 'Every number is in use: get returns -1.' })
        return
      }
      inUse[number] = true
      outputs.push(number)
      snap({ phase: 'fresh', op, opIndex, number, output: number, activeLine: 7, message: `Mark ${number} in use and return it.` })
    } else if (op.type === 'check') {
      const available = op.number >= 0 && op.number < maxNumbers && !inUse[op.number]
      outputs.push(available)
      snap({ phase: 'check', op, opIndex, number: op.number, output: available, activeLine: 9, message: `check(${op.number}): ${available ? 'available' : 'in use'}.` })
    } else {
      outputs.push(null)
      if (op.number >= 0 && op.number < maxNumbers && inUse[op.number]) {
        inUse[op.number] = false
        released.push(op.number)
        snap({ phase: 'release', op, opIndex, number: op.number, output: null, activeLine: 12, message: `release(${op.number}): free it and push it on the released stack.` })
      } else {
        snap({ phase: 'release', op, opIndex, number: op.number, output: null, activeLine: 11, message: `release(${op.number}): already free, nothing changes.` })
      }
    }
  })

  snap({ phase: 'done', op: null, opIndex: operations.length, number: null, output: null, activeLine: 1, message: 'All operations applied.' })
  return { input: { maxNumbers, operations }, result: outputs, frames }
}

export const code = [
  'CLASS PhoneDirectory(maxNumbers)',
  '  inUse ← maxNumbers flags, all false; released ← empty stack; nextFresh ← 0',
  'FUNCTION get()',
  '  IF released is not empty THEN number ← pop(released)',
  '  ELSE IF nextFresh < maxNumbers THEN number ← nextFresh; nextFresh ← nextFresh + 1',
  '  ELSE RETURN -1',
  '  inUse[number] ← true; RETURN number',
  'FUNCTION check(number)',
  '  RETURN 0 ≤ number < maxNumbers AND NOT inUse[number]',
  'FUNCTION release(number)',
  '  IF 0 ≤ number < maxNumbers AND inUse[number] THEN',
  '    inUse[number] ← false; push(released, number)',
]

export const python = `class PhoneDirectory:
    def __init__(self, maxNumbers):
        self.max_numbers = maxNumbers
        self.in_use = [False] * maxNumbers
        self.released = []
        self.next_fresh = 0
    def get(self):
        if self.released:
            number = self.released.pop()
        elif self.next_fresh < self.max_numbers:
            number = self.next_fresh
            self.next_fresh += 1
        else:
            return -1
        self.in_use[number] = True
        return number
    def check(self, number):
        return 0 <= number < self.max_numbers and not self.in_use[number]
    def release(self, number):
        if 0 <= number < self.max_numbers and self.in_use[number]:
            self.in_use[number] = False
            self.released.append(number)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 3, 3: 7, 4: 8, 5: 10, 6: 14, 7: 15, 8: 17, 9: 18, 10: 19, 11: 20, 12: 21 }
