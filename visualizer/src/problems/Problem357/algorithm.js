// Count numbers with unique digits in [0, 10^n) by extending the number of choices per place.
export const phases = [
  { id: 'init', label: 'Start', description: 'One-digit numbers 0-9 all have unique digits, so the count starts at 10.' },
  { id: 'choose', label: 'Length choices', description: 'For each longer length, list the choices for the new place: the first place has 9 nonzero digits, later places lose one more digit.' },
  { id: 'multiply', label: 'Multiply', description: 'Numbers of this length = unique-digit numbers of the previous length times the choices for the new place.' },
  { id: 'add', label: 'Accumulate', description: 'Add the numbers of this length to the running count.' },
  { id: 'shrink', label: 'Shrink', description: 'One more digit is now used, so one fewer digit is available for the next place.' },
  { id: 'done', label: 'Complete', description: 'Return the total count.' },
]

// Official constraint (unverified against local statement text): 0 <= n <= 8.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^\d+$/.test(trimmed)) throw new Error('Enter n as a whole number from 0 to 8.')
  const n = Number(trimmed)
  if (n > 8) throw new Error('The problem allows n from 0 to 8.')
  return n
}

function positionChoices(length) {
  // Place 1 has 9 nonzero digits; place k >= 2 has 11 - k digits left (one more is used each place).
  return Array.from({ length }, (_, index) => (index === 0 ? 9 : 11 - (index + 1)))
}

// Narration: each frame's `why` is built from that frame's own values. The first frame opens with the idea line.
const WHY = {
  init: f => f.length === 0
    ? 'We do this step and repeat it until every length up to n has been counted. With n = 0 only the number 0 exists, so no loop is needed.'
    : 'We do this step and repeat it until every length up to n has been counted. The 1-digit numbers 0 to 9 all have unique digits, so the count starts at 10.',
  choose: f => `Length ${f.length} adds one more place. The first place has 9 nonzero digits and each later place has one fewer, so this place has ${f.multiplier} choices.`,
  multiply: f => `Each unique-digit number of length ${f.length - 1} extends by one of the ${f.multiplier} choices, giving ${f.uniqueDigits} numbers of length ${f.length}.`,
  add: f => `Those ${f.uniqueDigits} new numbers join the running count, which is now ${f.count}.`,
  shrink: f => `One digit is now used up, so the next place has ${f.available} choices left.`,
  done: f => f.length <= 1
    ? `The loop stops here at once because only the 1-digit count is needed. The total is ${f.count}.`
    : `The loop stops here because every length from 2 to ${f.length} has been added. The total is ${f.count}.`,
}
const explain = frame => ({ ...frame, why: (WHY[frame.phase] ?? (() => frame.message))(frame) })

export function buildTrace(n) {
  const frames = []
  const groups = []
  let count = n === 0 ? 1 : 10
  let uniqueDigits = 9
  let available = 9
  const push = fields => frames.push(explain({ count, uniqueDigits, available, groups: groups.map(group => ({ ...group })), ...fields }))

  if (n === 0) {
    push({ phase: 'init', length: 0, activeLine: 2, positions: [], multiplier: null, message: 'n = 0: only the number 0, so the answer is 1.',
      compare: { left: { label: 'n', value: 0 }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal, so the answer is 1 straight away.' } })
    push({ phase: 'done', length: 0, activeLine: 10, positions: [], multiplier: null, message: 'Done. Count = 1.' })
    return { input: n, result: 1, frames }
  }

  push({ phase: 'init', length: 1, activeLine: 3, positions: [9], multiplier: null,
    message: '1-digit numbers 0-9 all have unique digits: count = 10.' })
  groups.push({ length: 1, count: 10 })

  for (let length = 2; length <= n; length++) {
    const positions = positionChoices(length)
    push({ phase: 'choose', length, activeLine: 6, positions, multiplier: available, message: `Length ${length}: the new place has ${available} choices.` })
    uniqueDigits *= available
    push({ phase: 'multiply', length, activeLine: 7, positions, multiplier: available,
      message: `${length}-digit numbers: ${uniqueDigits} with unique digits (× ${available}).` })
    count += uniqueDigits
    groups.push({ length, count: uniqueDigits })
    push({ phase: 'add', length, activeLine: 8, positions, multiplier: available,
      message: `Add ${uniqueDigits}: running count = ${count}.` })
    available -= 1
    push({ phase: 'shrink', length, activeLine: 9, positions, multiplier: null,
      message: `Available digits drop to ${available}.` })
  }

  push({ phase: 'done', length: n, activeLine: 10, positions: positionChoices(n), multiplier: null,
    message: `Done. ${count} numbers in [0, 10^${n}) have unique digits.` })
  return { input: n, result: count, frames }
}

export const code = [
  'FUNCTION countNumbersWithUniqueDigits(n)',
  '  IF n = 0 THEN RETURN 1',
  '  count ← 10',
  '  uniqueDigits ← 9',
  '  available ← 9',
  '  FOR length ← 2 TO n DO',
  '    uniqueDigits ← uniqueDigits × available',
  '    count ← count + uniqueDigits',
  '    available ← available − 1',
  '  RETURN count',
]

export const python = `def count_numbers_with_unique_digits(n):
    if n == 0:
        return 1
    count = 10
    unique_digits = 9
    available = 9
    for _ in range(2, n + 1):
        unique_digits *= available
        count += unique_digits
        available -= 1
    return count`

export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11 }
