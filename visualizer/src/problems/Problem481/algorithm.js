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
    push({ phase: 'done', activeLine: 2, why: 'The guard n = 0 is true, so there is no prefix to inspect. The count of 1s in an empty prefix is 0.', message: 'n = 0: there are no characters to count, so the answer is 0.', result: 0 })
    return { input: n, result: 0, frames }
  }

  push({ phase: 'init', activeLine: 3, why: 'The rule defines the string by its own run lengths, so it needs a starting seed. The seed 1, 2, 2 gives the first run length of 2 for the 1 that comes next.', message: 'Seed the string with 1, 2, 2.' })
  push({ phase: 'init', activeLine: 4, why: 'Indices 0 and 1 are already placed by the seed, so the first run length still to be read is at index 2.', message: 'The read pointer starts at index 2, because s[0] and s[1] are already placed.' })
  push({ phase: 'init', activeLine: 5, why: 'The first unread run is written with the digit 1, because the string alternates 1, 2, 1, 2 and the seed ends in 2.', message: 'The next digit to append is 1.' })

  while (s.length < n) {
    push({ phase: 'read', activeLine: 6, why: `The loop repeats while the string is short. It holds ${s.length} characters and needs ${n}, so the loop must keep generating.`, compare: { left: { label: 'Length of s', value: s.length }, right: { label: 'n', value: n }, op: '<', verdict: 'Still short, so keep generating.' }, message: `${s.length} < ${n}, so keep generating.` })
    const count = s[i]
    push({ phase: 'read', activeLine: 7, count, why: `The pointer is at index ${i}, and s[${i}] is ${count}. That value is the length of the next run, so ${count} copies of ${digit} must be added.`, message: `Read s[${i}] = ${count}: append ${count} copies of ${digit}.` })
    const appendFrom = s.length
    for (let copy = 0; copy < count; copy++) s.push(digit)
    push({ phase: 'append', activeLine: 8, count, appendFrom, appendTo: s.length, why: `The run adds ${count} characters at positions ${appendFrom} to ${s.length - 1}. Every one of them is the digit ${digit}.`, message: `Appended ${count} × ${digit}; the string now has ${s.length} characters.` })
    digit = 3 - digit
    push({ phase: 'advance', activeLine: 9, why: `The runs alternate between 1 and 2, so the next run must use the other digit. The digit becomes ${digit}.`, message: `Toggle the digit to ${digit}.` })
    i += 1
    push({ phase: 'advance', activeLine: 10, why: `The next run length is read from the following position, index ${i}. The pointer moves forward because each run length is used exactly once.`, message: `Move the read pointer to index ${i}.` })
  }

  push({ phase: 'read', activeLine: 6, why: `The loop stops here because the string holds ${s.length} characters, which is at least n = ${n}. Generation is no longer needed.`, compare: { left: { label: 'Length of s', value: s.length }, right: { label: 'n', value: n }, op: '>=', verdict: 'Long enough, so stop generating.' }, message: `${s.length} ≥ ${n}, so stop generating.` })
  const ones = s.slice(0, n).filter(value => value === 1).length
  push({ phase: 'done', activeLine: 11, why: `Only the first ${n} characters are counted, and each 1 among them adds one. There are ${ones} ones in that prefix, which is the answer.`, message: `Count the 1s in the first ${n} characters: ${ones}.`, result: ones })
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
