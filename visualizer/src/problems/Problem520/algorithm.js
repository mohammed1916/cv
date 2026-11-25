// Detect Capital: a word is valid when all letters are upper, all lower, or only the first is upper.
// Official constraints (verified locally): 1 <= length <= 100, English letters only.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the word and prepare the three capital-pattern checks.' },
  { id: 'all-upper', label: 'All upper?', description: 'Test whether every letter is uppercase.' },
  { id: 'all-lower', label: 'All lower?', description: 'Test whether every letter is lowercase.' },
  { id: 'title', label: 'Title case?', description: 'Test whether the first letter is uppercase and every later letter is lowercase.' },
  { id: 'accept', label: 'Valid', description: 'One pattern matched, so the capital usage is valid.' },
  { id: 'reject', label: 'Invalid', description: 'No pattern matched, so the capital usage is invalid.' },
]

export function parseInput(text) {
  const word = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (word.length < 1 || word.length > 100) throw new Error('The word must have between 1 and 100 letters.')
  if (!/^[A-Za-z]+$/.test(word)) throw new Error('The word must contain only English letters.')
  return word
}

export function buildTrace(word) {
  const frames = []
  const push = fields => frames.push({ word, ...fields })
  const allUpper = word === word.toUpperCase()
  const allLower = word === word.toLowerCase()
  const titleCase = word[0] === word[0].toUpperCase() && word.slice(1) === word.slice(1).toLowerCase()
  const checks = { allUpper: null, allLower: null, titleCase: null }

  push({ phase: 'init', activeLine: 1, checks: { ...checks }, result: null, message: `Check capital usage in "${word}".` })

  checks.allUpper = allUpper
  push({ phase: 'all-upper', activeLine: 2, checks: { ...checks }, result: null,
    message: allUpper ? 'Every letter is uppercase.' : 'Not every letter is uppercase.' })
  if (allUpper) {
    push({ phase: 'accept', activeLine: 3, checks: { ...checks }, result: true, message: 'Valid: all uppercase.' })
    return { input: word, result: true, frames }
  }

  checks.allLower = allLower
  push({ phase: 'all-lower', activeLine: 4, checks: { ...checks }, result: null,
    message: allLower ? 'Every letter is lowercase.' : 'Not every letter is lowercase.' })
  if (allLower) {
    push({ phase: 'accept', activeLine: 5, checks: { ...checks }, result: true, message: 'Valid: all lowercase.' })
    return { input: word, result: true, frames }
  }

  checks.titleCase = titleCase
  push({ phase: 'title', activeLine: 6, checks: { ...checks }, result: null,
    message: titleCase ? 'First letter is uppercase and the rest are lowercase.' : 'Title-case pattern does not match.' })
  if (titleCase) {
    push({ phase: 'accept', activeLine: 7, checks: { ...checks }, result: true, message: 'Valid: only the first letter is uppercase.' })
    return { input: word, result: true, frames }
  }

  push({ phase: 'reject', activeLine: 8, checks: { ...checks }, result: false, message: 'Invalid: mixed capital usage.' })
  return { input: word, result: false, frames }
}

export const code = [
  'FUNCTION detectCapitalUse(word)',
  '  IF every letter of word is uppercase THEN',
  '    RETURN true',
  '  IF every letter of word is lowercase THEN',
  '    RETURN true',
  '  IF the first letter is uppercase AND the rest are lowercase THEN',
  '    RETURN true',
  '  RETURN false',
]

export const python = `def detect_capital_use(word):
    if word.isupper():
        return True
    if word.islower():
        return True
    if word[0].isupper() and word[1:].islower():
        return True
    return False`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
