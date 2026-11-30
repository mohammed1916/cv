// Backtracking over the keypad: each digit contributes one letter to the path.
export const KEYPAD = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' }

export const phases = [
  { id: 'init', label: 'Start', description: 'Create the empty result list and begin with digit 0.' },
  { id: 'choose', label: 'Choose letter', description: 'Append one letter for the current digit, then recurse to the next digit.' },
  { id: 'record', label: 'Record', description: 'The path has one letter per digit, so store its string.' },
  { id: 'unchoose', label: 'Undo choice', description: 'Remove the last letter so the next letter can be tried.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded combination.' },
]

// Official constraints: 0 <= digits.length <= 4, and each digit is in 2..9.
export function parseInput(text) {
  const digits = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[2-9]*$/.test(digits)) throw new Error('Digits must use only the characters 2 through 9.')
  if (digits.length > 4) throw new Error('The problem allows at most four digits.')
  return digits
}

export function buildTrace(digits) {
  const frames = []
  const result = []
  const path = []
  const push = fields => frames.push({ compare: null, ...fields, path: [...path], res: [...result] })

  if (digits.length === 0) {
    push({ phase: 'init', i: 0, activeDigit: null, activeChar: null, activeLine: 2, why: 'An empty digit string has no letters to choose, so the answer is empty.', message: 'No digits: the answer is the empty list.' })
    push({ phase: 'done', i: 0, activeDigit: null, activeChar: null, activeLine: 12, why: 'Nothing was recorded, so the result stays empty.', message: 'Done. 0 combinations.' })
    return { input: digits, result: [], frames }
  }

  push({ phase: 'init', i: 0, activeDigit: null, activeChar: null, activeLine: 3, why: 'Backtracking needs an empty result list and an empty path before any letter is chosen.', message: `Start for digits "${digits}" with an empty result list.` })

  function backtrack(i) {
    if (i === digits.length) {
      result.push(path.join(''))
      push({ phase: 'record', i, activeDigit: null, activeChar: null, activeLine: 6, why: `Path "${path.join('')}" has ${i} letters for ${digits.length} digits, so it is complete and stored.`, compare: { left: { label: 'Path length', value: i }, right: { label: 'Digit count', value: digits.length }, op: '=', verdict: 'Every digit has contributed one letter.' }, message: `Complete: "${path.join('')}".` })
      return
    }
    const digit = digits[i]
    for (const letter of KEYPAD[digit]) {
      path.push(letter)
      push({ phase: 'choose', i, activeDigit: digit, activeChar: letter, activeLine: 8, why: `Digit '${digit}' at index ${i} offers '${letter}', so the path extends to ${i + 1} letter(s).`,
        message: `Digit '${digit}' → try '${letter}', path "${path.join('')}".` })
      backtrack(i + 1)
      path.pop()
      push({ phase: 'unchoose', i, activeDigit: digit, activeChar: letter, activeLine: 10, why: `Letter '${letter}' is finished for digit ${i}, so the next letter for '${digit}' is tried.`,
        message: `Backtrack: remove '${letter}', path "${path.join('')}".` })
    }
  }

  backtrack(0)
  push({ phase: 'done', i: digits.length, activeDigit: null, activeChar: null, activeLine: 12, why: `All ${digits.length} digits were explored, leaving ${result.length} recorded combination(s).`, message: `Done. ${result.length} combinations.` })
  return { input: digits, result: [...result], frames }
}

export const code = [
  'FUNCTION letterCombinations(digits)',
  '  IF digits is empty THEN RETURN []',
  '  result ← empty list',
  '  FUNCTION backtrack(i, path)',
  '    IF i = length(digits) THEN',
  '      ADD join(path) TO result, then RETURN',
  '    FOR EACH letter IN keypad[digits[i]]',
  '      APPEND letter TO path',
  '      backtrack(i + 1, path)',
  '      REMOVE the last letter FROM path',
  '  backtrack(0, empty path)',
  '  RETURN result',
]

export const python = `def letter_combinations(digits):
    if not digits:
        return []
    keypad = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
              '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    result = []
    path = []
    def backtrack(i):
        if i == len(digits):
            result.append(''.join(path))
            return
        for letter in keypad[digits[i]]:
            path.append(letter)
            backtrack(i + 1)
            path.pop()
    backtrack(0)
    return result`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 8, 5: 9, 6: 10, 7: 12, 8: 13, 9: 14, 10: 15, 11: 16, 12: 17 }
