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
  const push = fields => frames.push({ word, why: '', compare: null, ...fields })
  const allUpper = word === word.toUpperCase()
  const allLower = word === word.toLowerCase()
  const titleCase = word[0] === word[0].toUpperCase() && word.slice(1) === word.slice(1).toLowerCase()
  const checks = { allUpper: null, allLower: null, titleCase: null }
  const upperCount = [...word].filter(ch => ch === ch.toUpperCase() && ch !== ch.toLowerCase()).length
  const lowerCount = [...word].filter(ch => ch === ch.toLowerCase() && ch !== ch.toUpperCase()).length

  push({ phase: 'init', activeLine: 1, checks: { ...checks }, result: null,
    why: `We try three allowed shapes in order and repeat only as far as needed. The word is "${word}", so the first test is whether every one of its ${word.length} letters is uppercase.`,
    message: `Check capital usage in "${word}".` })

  checks.allUpper = allUpper
  push({ phase: 'all-upper', activeLine: 2, checks: { ...checks }, result: null,
    why: `All-uppercase needs every letter to be capital. The word has ${upperCount} uppercase letter${upperCount === 1 ? '' : 's'} out of ${word.length}.`,
    compare: { left: { label: 'Uppercase letters', value: upperCount }, right: { label: 'Word length', value: word.length }, op: allUpper ? '==' : '!=', verdict: allUpper ? 'They match, so every letter is capital.' : 'They differ, so this shape fails.' },
    message: allUpper ? 'Every letter is uppercase.' : 'Not every letter is uppercase.' })
  if (allUpper) {
    push({ phase: 'accept', activeLine: 3, checks: { ...checks }, result: true,
      why: 'The loop stops here because the all-uppercase shape already matched. Any valid shape is enough, so the other two tests are skipped.',
      message: 'Valid: all uppercase.' })
    return { input: word, result: true, frames }
  }

  checks.allLower = allLower
  push({ phase: 'all-lower', activeLine: 4, checks: { ...checks }, result: null,
    why: `All-lowercase needs every letter to be small. The word has ${lowerCount} lowercase letter${lowerCount === 1 ? '' : 's'} out of ${word.length}.`,
    compare: { left: { label: 'Lowercase letters', value: lowerCount }, right: { label: 'Word length', value: word.length }, op: allLower ? '==' : '!=', verdict: allLower ? 'They match, so every letter is small.' : 'They differ, so this shape fails.' },
    message: allLower ? 'Every letter is lowercase.' : 'Not every letter is lowercase.' })
  if (allLower) {
    push({ phase: 'accept', activeLine: 5, checks: { ...checks }, result: true,
      why: 'The loop stops here because the all-lowercase shape matched. The word is valid, so the title-case test is skipped.',
      message: 'Valid: all lowercase.' })
    return { input: word, result: true, frames }
  }

  checks.titleCase = titleCase
  push({ phase: 'title', activeLine: 6, checks: { ...checks }, result: null,
    why: `Title case allows only the first letter to be capital. The first letter is "${word[0]}" and the remaining ${word.length - 1} letters must all be small.`,
    compare: { left: { label: 'First letter', value: word[0] === word[0].toUpperCase() ? 1 : 0 }, right: { label: 'Required', value: 1 }, op: titleCase ? '==' : '!=', verdict: titleCase ? 'The first letter is capital and the rest are small.' : 'The shape fails.' },
    message: titleCase ? 'First letter is uppercase and the rest are lowercase.' : 'Title-case pattern does not match.' })
  if (titleCase) {
    push({ phase: 'accept', activeLine: 7, checks: { ...checks }, result: true,
      why: 'The loop stops here because the title-case shape matched. This is the last allowed shape, so the word is valid.',
      message: 'Valid: only the first letter is uppercase.' })
    return { input: word, result: true, frames }
  }

  push({ phase: 'reject', activeLine: 8, checks: { ...checks }, result: false,
    why: 'The loop stops here with no match, because all three shapes failed. A capital letter sits in the wrong place, so the word is invalid.',
    message: 'Invalid: mixed capital usage.' })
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
