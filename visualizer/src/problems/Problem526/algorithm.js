// Place 1..n one position at a time. Position pos accepts value v only when
// v divides pos or pos divides v. Count every complete placement.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with position 1, no used values, and a count of 0.' },
  { id: 'place', label: 'Fill position', description: 'Try each value for the current position.' },
  { id: 'check', label: 'Check value', description: 'A value is allowed when it is unused and divides the position or is divisible by it.' },
  { id: 'choose', label: 'Choose value', description: 'Place the value here and move to the next position.' },
  { id: 'found', label: 'Complete arrangement', description: 'Every position is filled, so this arrangement counts.' },
  { id: 'undo', label: 'Undo choice', description: 'Remove the value so the next candidate can be tried.' },
  { id: 'done', label: 'Complete', description: 'Return the number of beautiful arrangements.' },
]

// Official constraint: 1 <= n <= 15. The visual trace is capped at n <= 8 so the frame list stays small.
export const VISUAL_LIMIT = 8

export function parseInput(text) {
  const value = String(text ?? '').trim()
  if (!/^\d+$/.test(value)) throw new Error('Enter a single integer n.')
  const n = Number(value)
  if (n < 1 || n > 15) throw new Error('n must be between 1 and 15.')
  if (n > VISUAL_LIMIT) throw new Error(`Visual limit: use n ≤ ${VISUAL_LIMIT} so every step stays readable (the official range is 1 to 15).`)
  return n
}

export function buildTrace(n) {
  const frames = []
  const arrangement = []
  const used = new Set()
  let count = 0

  const push = fields => frames.push({
    pos: 0, candidate: null, valid: null, arrangement: [...arrangement], used: [...used].sort((a, b) => a - b), count, n, ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: `Start for n = ${n}: positions 1..${n}, no values used yet.`,
    why: 'We do this step and repeat it, position by position, until every position is filled or every choice has been tried. Position 1 starts with no values used.' })

  function place(pos) {
    if (pos > n) {
      count += 1
      push({ pos, phase: 'found', activeLine: 4, message: `Position ${pos} is past n, so arrangement [${arrangement.join(', ')}] counts. Total ${count}.`,
        why: `The loop stops here because position ${pos} is past n: every position has a value, so the arrangement [${arrangement.join(', ')}] is beautiful and the total becomes ${count}.` })
      return
    }
    push({ pos, phase: 'place', activeLine: 5, message: `Fill position ${pos}: try values 1..${n}.`,
      why: `Position ${pos} needs a value, so we try each value from 1 to ${n} in turn. The values already placed for positions 1 to ${pos - 1} stay fixed.` })
    for (let v = 1; v <= n; v++) {
      const related = v % pos === 0 || pos % v === 0
      const allowed = !used.has(v) && related
      const verdict = used.has(v)
        ? 'Already used, so it is not allowed.'
        : related
          ? (v % pos === 0 ? 'The value divides the position, so it is allowed.' : 'The position divides the value, so it is allowed.')
          : 'Neither divides the other, so it is not allowed.'
      push({ pos, candidate: v, valid: allowed, phase: 'check', activeLine: 6,
        message: `Position ${pos}, value ${v}: ${used.has(v) ? 'already used' : related ? 'divisible relation holds' : 'no divisible relation'}${allowed ? ', allowed.' : '.'}`,
        why: `Value ${v} is tested for position ${pos}. A value must be unused and must divide the position or be divisible by it.`,
        compare: { left: { label: 'Value', value: v }, right: { label: 'Position', value: pos }, op: '≠', verdict } })
      if (!allowed) continue
      used.add(v)
      arrangement.push(v)
      push({ pos, candidate: v, valid: true, phase: 'choose', activeLine: 7, message: `Place ${v} at position ${pos}.`,
        why: `Value ${v} fits position ${pos}, so it is placed there and marked used. The search then moves on to position ${pos + 1}.` })
      place(pos + 1)
      arrangement.pop()
      used.delete(v)
      push({ pos, candidate: v, valid: true, phase: 'undo', activeLine: 8, message: `Remove ${v} from position ${pos}.`,
        why: `Backtrack: every continuation after value ${v} at position ${pos} has been explored, so ${v} is removed and position ${pos} tries its next value.` })
    }
  }

  place(1)
  push({ pos: n + 1, phase: 'done', activeLine: 10, message: `Done. ${count} beautiful arrangements for n = ${n}.`,
    why: `The loop stops here because every value for position 1 has been tried and every branch explored. The count ${count} is the answer.` })
  return { input: n, result: count, frames }
}

export const code = [
  'FUNCTION countArrangements(n)',
  '  count ← 0; used ← empty set; arrangement ← empty list',
  '  FUNCTION place(pos)',
  '    IF pos > n THEN count ← count + 1; RETURN',
  '    FOR v ← 1 TO n',
  '      IF v not in used AND (v MOD pos = 0 OR pos MOD v = 0) THEN',
  '        add v to used and to arrangement; place(pos + 1)',
  '        remove v from used and from arrangement',
  '  place(1)',
  '  RETURN count',
]

export const python = `def count_arrangements(n):
    count = 0
    used = [False] * (n + 1)
    arrangement = []
    def place(pos):
        nonlocal count
        if pos > n:
            count += 1
            return
        for v in range(1, n + 1):
            if not used[v] and (v % pos == 0 or pos % v == 0):
                used[v] = True
                arrangement.append(v)
                place(pos + 1)
                arrangement.pop()
                used[v] = False
    place(1)
    return count`

export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 7, 5: 10, 6: 11, 7: 12, 8: 15, 9: 17, 10: 18 }
