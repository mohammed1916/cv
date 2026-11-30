// Scan from the right: skip trailing spaces, then count letters until the next space or the start.

export const phases = [
  { id: 'init', label: 'Start at the right', description: 'Point i at the last character of the string.' },
  { id: 'skip', label: 'Skip spaces', description: 'Trailing spaces are not part of the last word, so move left past them.' },
  { id: 'count', label: 'Count letters', description: 'Each non-space character from the right belongs to the last word, so count it.' },
  { id: 'done', label: 'Complete', description: 'The count is the length of the last word.' },
]

// Official constraints: 1 <= s.length <= 10^4, letters and spaces only, and at least one word.
export function parseInput(text) {
  let s = String(text ?? '')
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1)
  if (!/^[A-Za-z ]+$/.test(s)) throw new Error('Use only English letters and spaces.')
  if (!/[A-Za-z]/.test(s)) throw new Error('The string must contain at least one word.')
  return s
}

export function buildTrace(s) {
  const frames = []
  const counted = []
  const skipped = []
  let i = s.length - 1
  const push = fields => frames.push({ i, length: 0, counted: [...counted], skipped: [...skipped], result: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'The last word is found by reading from the right end of the string.', message: `Start at i = ${i}, the rightmost character.` })

  while (i >= 0 && s[i] === ' ') {
    skipped.push(i)
    push({ phase: 'skip', activeLine: 3, why: 'Trailing spaces are not part of the last word, so each is checked before being skipped.', compare: { left: { label: `s[${i}]`, value: s[i] }, right: { label: 'Space', value: ' ' }, op: '=', verdict: 'Equal, so this character is skipped.' }, message: `s[${i}] is a space, so skip it.` })
    i--
    push({ phase: 'skip', activeLine: 4, why: 'After a space is skipped, the next character to the left is checked.', message: `i moves left to ${i}.` })
  }

  let length = 0
  push({ phase: 'count', activeLine: 5, why: 'Letters are only counted once the first non-space character is reached.', message: `Last word starts at the first non-space from the right. Length starts at 0.` })

  while (i >= 0 && s[i] !== ' ') {
    counted.push(i)
    push({ phase: 'count', activeLine: 6, why: 'A character that is not a space must belong to the last word.', compare: { left: { label: `s[${i}]`, value: s[i] }, right: { label: 'Space', value: ' ' }, op: '≠', verdict: 'Different, so it is part of the last word.' }, message: `s[${i}] = '${s[i]}' is not a space, so it is part of the last word.` })
    length++
    push({ phase: 'count', activeLine: 7, why: 'Each letter of the last word adds one to the length.', message: `length increases to ${length}.` })
    i--
    push({ phase: 'count', activeLine: 8, why: 'Moving left keeps reading the same word until a space or the start.', message: i >= 0 ? `i moves left to ${i}.` : 'i has passed the start of the string.' })
  }

  push({ phase: 'done', activeLine: 9, why: 'A space or the start of the string ends the last word, so the count is final.', length, result: length, message: `Return ${length}.` })
  return { input: s, result: length, frames }
}

export const code = [
  'FUNCTION lengthOfLastWord(s)',
  '  i ← length(s) − 1',
  '  WHILE i ≥ 0 AND s[i] = " " DO',
  '    i ← i − 1',
  '  length ← 0',
  '  WHILE i ≥ 0 AND s[i] ≠ " " DO',
  '    length ← length + 1',
  '    i ← i − 1',
  '  RETURN length',
]

export const python = `def length_of_last_word(s):
    i = len(s) - 1
    while i >= 0 and s[i] == ' ':
        i -= 1
    length = 0
    while i >= 0 and s[i] != ' ':
        length += 1
        i -= 1
    return length`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
