// Magical string (Problem 481). The string is built from run lengths that it also contains:
// s[i] says how many copies of the next digit to append, and the digit alternates 1, 2, 1, ...
// The seed is 1 2 2, so the read pointer starts at index 2.
// Official range (from the cached local statement): 1 <= n <= 10^5.
// n = 0 is kept as an authored empty-prefix case; the solver returns 0 for it.

export const phases = [
  { id: 'init', label: 'Seed', description: 'Start with 1 2 2. The read pointer begins at index 2 and the next digit is 1.' },
  { id: 'read', label: 'Read run length', description: 'Check whether the string is long enough, then read s[i] as the run length.' },
  { id: 'append', label: 'Append run', description: 'Append that many copies of the current digit to the string.' },
  { id: 'advance', label: 'Advance', description: 'Toggle the digit and move the read pointer one step right.' },
  { id: 'done', label: 'Count ones', description: 'Count the 1s among the first n characters.' },
]

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter n as a whole number, for example 37.')
  const n = Number(raw)
  if (n > 100000) throw new Error('n must be at most 100000.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const s = [1, 2, 2]
  let i = 2
  let digit = 1
  const push = fields => frames.push({ s: [...s], i, digit, count: null, appendFrom: null, appendTo: null, result: null, ...fields })

  if (n === 0) {
    push({ phase: 'done', activeLine: 2, message: 'n = 0: there are no characters to count, so the answer is 0.', result: 0 })
    return { input: n, result: 0, frames }
  }

  push({ phase: 'init', activeLine: 3, message: 'Seed the string with 1, 2, 2.' })
  push({ phase: 'init', activeLine: 4, message: 'The read pointer starts at index 2, because s[0] and s[1] are already placed.' })
  push({ phase: 'init', activeLine: 5, message: 'The next digit to append is 1.' })

  while (s.length < n) {
    push({ phase: 'read', activeLine: 6, message: `${s.length} < ${n}, so keep generating.` })
    const count = s[i]
    push({ phase: 'read', activeLine: 7, count, message: `Read s[${i}] = ${count}: append ${count} copies of ${digit}.` })
    const appendFrom = s.length
    for (let copy = 0; copy < count; copy++) s.push(digit)
    push({ phase: 'append', activeLine: 8, count, appendFrom, appendTo: s.length, message: `Appended ${count} × ${digit}; the string now has ${s.length} characters.` })
    digit = 3 - digit
    push({ phase: 'advance', activeLine: 9, message: `Toggle the digit to ${digit}.` })
    i += 1
    push({ phase: 'advance', activeLine: 10, message: `Move the read pointer to index ${i}.` })
  }

  push({ phase: 'read', activeLine: 6, message: `${s.length} ≥ ${n}, so stop generating.` })
  const ones = s.slice(0, n).filter(value => value === 1).length
  push({ phase: 'done', activeLine: 11, message: `Count the 1s in the first ${n} characters: ${ones}.`, result: ones })
  return { input: n, result: ones, frames }
}

export const code = [
  'FUNCTION magicalString(n)',
  '  IF n = 0 THEN RETURN 0',
  '  s ← [1, 2, 2]',
  '  i ← 2',
  '  digit ← 1',
  '  WHILE length(s) < n',
  '    count ← s[i]',
  '    APPEND count copies of digit TO s',
  '    digit ← 3 - digit',
  '    i ← i + 1',
  '  RETURN number of 1s in the first n items of s',
]

export const python = `def magical_string(n):
    if n == 0:
        return 0
    s = [1, 2, 2]
    i = 2
    digit = 1
    while len(s) < n:
        count = s[i]
        s.extend([digit] * count)
        digit = 3 - digit
        i += 1
    return sum(1 for x in s[:n] if x == 1)`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 11, 11: 12 }
