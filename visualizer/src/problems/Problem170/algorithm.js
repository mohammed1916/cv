// Counter of stored numbers. find(value) walks the distinct stored numbers and asks whether the
// partner value - num is also stored: a different number, or the same number stored at least twice.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty counter of the numbers added so far.' },
  { id: 'add', label: 'Add', description: 'Count one more copy of the added number.' },
  { id: 'scan', label: 'Next stored number', description: 'Take the next distinct stored number as the candidate.' },
  { id: 'check', label: 'Check partner', description: 'Work out the partner that would make the query, then test whether it can be used.' },
  { id: 'hit', label: 'Pair found', description: 'A valid pair exists, so find returns true without scanning further.' },
  { id: 'miss', label: 'No pair', description: 'Every stored number was checked and none has a valid partner.' },
  { id: 'done', label: 'Finished', description: 'Every operation is handled; the answers are listed in call order.' },
]

// Official constraint status: the statement is not in local-reference (missing-statement), so the value bound
// of 100000 and the call bound of 10000 are UNVERIFIED and are applied as a visual safety limit only.
const VALUE_BOUND = 100000
const CALL_BOUND = 10000

export function parseInput(text) {
  let ops
  try {
    ops = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON list of calls, such as [["add",4],["find",8]].')
  }
  if (!Array.isArray(ops) || ops.length === 0) throw new Error('Enter at least one call.')
  if (ops.length > CALL_BOUND) throw new Error(`Enter at most ${CALL_BOUND} calls.`)
  ops.forEach((op, index) => {
    if (!Array.isArray(op) || op.length !== 2 || (op[0] !== 'add' && op[0] !== 'find')) {
      throw new Error(`Call ${index + 1} must be ["add", number] or ["find", number].`)
    }
    if (!Number.isInteger(op[1]) || Math.abs(op[1]) > VALUE_BOUND) {
      throw new Error(`Call ${index + 1} needs an integer between -${VALUE_BOUND} and ${VALUE_BOUND}.`)
    }
  })
  return ops.map(([name, value]) => [name, value])
}

export function buildTrace(ops) {
  const frames = []
  const counts = new Map()
  const answers = []
  const state = { call: 0, op: null, value: null, candidate: null, complement: null, scanned: 0 }
  const WHY = {
    start: "An empty counter is the starting point before any numbers are added.",
    add: "Storing a copy of the number lets later find calls use it as a partner.",
    scan: "Each distinct stored number is tried once as the first half of a pair.",
    check: "The partner must be stored, or the same number must be stored twice.",
    hit: "A valid partner exists, so this find call can answer true at once.",
    miss: "No stored number has a valid partner, so this find call answers false.",
    done: "All calls are handled, so the answers are listed in call order.",
  }
  // Compare the partner with the candidate, or the copy count with one, on the pairing checks.
  const compareFor = (phase, activeLine) => {
    const { candidate, complement } = state
    if (candidate === null || complement === null) return null
    if (activeLine === 9) {
      const count = counts.get(candidate) ?? 0
      return { left: { label: `copies of ${candidate}`, value: count }, right: { label: "Needed", value: 2 }, op: count > 1 ? ">=" : "<", verdict: count > 1 ? "Two copies are stored, so they make the value." : "Only one copy is stored." }
    }
    if (phase === "check" || phase === "hit") {
      const same = complement === candidate
      return { left: { label: "Partner", value: complement }, right: { label: "Candidate", value: candidate }, op: same ? "===" : "!==", verdict: same ? "The same number, so it needs two copies." : "A different number, so look it up." }
    }
    return null
  }
  const frame = (phase, activeLine, message, why = WHY[phase]) => frames.push({
    ...state, phase, activeLine, message,
    counts: [...counts.entries()],
    answers: [...answers],
    why,
    compare: compareFor(phase, activeLine),
  })

  frame('start', 1, 'Create an empty counter. Nothing has been added yet.',
    'We add numbers one at a time, then answer each find by scanning the stored numbers until a partner is found or none is left.')
  ops.forEach(([name, value], index) => {
    Object.assign(state, { call: index + 1, op: name, value, candidate: null, complement: null, scanned: 0 })
    if (name === 'add') {
      counts.set(value, (counts.get(value) ?? 0) + 1)
      frame('add', 3, `add(${value}): the counter now holds ${counts.get(value)} of ${value}.`,
        `add(${value}) stores one more copy of ${value}, so it can partner a later find call.`)
      return
    }

    let found = false
    for (const num of [...counts.keys()]) {
      state.scanned += 1
      Object.assign(state, { candidate: num, complement: null })
      frame('scan', 5, `Candidate ${num}: ${state.scanned} of ${counts.size} distinct stored numbers.`,
        `Find(${value}) tries ${num} as the first half of a pair, which is number ${state.scanned} of ${counts.size} distinct stored numbers.`)
      const complement = value - num
      Object.assign(state, { complement })
      frame('check', 6, `Partner ${complement} = ${value} − ${num}.`,
        `The partner must be ${value} − ${num} = ${complement}, so that ${num} and ${complement} add to ${value}.`)
      if (complement !== num) {
        if (counts.has(complement)) {
          frame('hit', 8, `${complement} is stored and is a different number, so ${num} + ${complement} = ${value}.`,
            `${complement} is stored and differs from ${num}, so the pair is valid. The loop stops here because find can return true.`)
          found = true
          break
        }
        frame('check', 8, `${complement} is not stored, so ${num} cannot be used.`,
          `${complement} is not in the counter, so ${num} has no partner and the scan moves on.`)
      } else if (counts.get(num) > 1) {
        frame('hit', 9, `${num} is stored ${counts.get(num)} times, so two copies make ${value}.`,
          `${num} is its own partner, and ${counts.get(num)} copies are stored. The loop stops here because two copies make ${value}.`)
        found = true
        break
      } else {
        frame('check', 9, `Only one ${num} is stored, and it cannot pair with itself.`,
          `${num} would pair with itself, but only one copy is stored, so this candidate is rejected.`)
      }
    }

    if (found) {
      answers.push(true)
      return
    }
    Object.assign(state, { candidate: null, complement: null })
    frame('miss', 10, `No two stored numbers add to ${value}, so find returns false.`,
      `Every distinct stored number was tried and none has a valid partner, so find(${value}) stops and returns false.`)
    answers.push(false)
  })

  Object.assign(state, { call: ops.length, op: null, value: null, candidate: null, complement: null, scanned: 0 })
  frame('done', 10, `Finished. Answers in call order: ${answers.map(String).join(', ') || 'none'}.`,
    `All ${ops.length} calls are handled, so the recorded answers are returned in call order.`)
  return { input: ops, result: answers, frames }
}

export const code = [
  'CLASS TwoSum: counts ← empty map',
  'METHOD add(number)',
  '  counts[number] ← counts[number] + 1',
  'METHOD find(value)',
  '  FOR EACH num IN counts',
  '    complement ← value − num',
  '    IF complement ≠ num THEN',
  '      IF complement IN counts THEN RETURN true',
  '    ELSE IF counts[num] > 1 THEN RETURN true',
  '  RETURN false',
]

export const python = `class TwoSum:
    def __init__(self):
        self.counts = {}
    def add(self, number):
        self.counts[number] = self.counts.get(number, 0) + 1
    def find(self, value):
        for num in self.counts:
            complement = value - num
            if complement != num:
                if complement in self.counts:
                    return True
            elif self.counts[num] > 1:
                return True
        return False`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 3, 2: 4, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 12, 10: 14 }
