// Read the title left to right. Each letter adds its value (A = 1 ... Z = 26) after the running
// result is shifted one place up by a factor of 26.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with a result of zero, before any letter is read.' },
  { id: 'read', label: 'Read letter', description: 'Move to the next letter, from left to right.' },
  { id: 'value', label: 'Letter value', description: 'Look up the letter position: A is 1, B is 2, and so on up to Z is 26.' },
  { id: 'update', label: 'Shift and add', description: 'Multiply the running result by 26 and add this letter value.' },
  { id: 'done', label: 'Result', description: 'Every letter has been read, so the running result is the column number.' },
]

// Official constraints (verified against local-reference/leetcode/raw/excel-sheet-column-number.json):
// 1 <= length <= 7, uppercase letters only, and the title lies in the lexicographic range ["A", "FXSHRXW"].
const RANGE_START = 'A'
const RANGE_END = 'FXSHRXW'

export function parseInput(text) {
  const title = String(text ?? '').trim()
  if (!/^[A-Z]{1,7}$/.test(title)) throw new Error('Enter 1 to 7 uppercase letters, such as AB.')
  if (title < RANGE_START || title > RANGE_END) throw new Error('The title must lie in the official range from A to FXSHRXW.')
  return title
}

export function buildTrace(title) {
  const frames = []
  let result = 0
  // One plain reason per phase; compare is set only on the letter-value frames.
  const WHY = {
    start: 'The column number starts at zero, before any letter has been read.',
    read: 'Each letter is a base-26 digit, so the title is read from left to right.',
    value: "Each letter's alphabet position is its digit value, counting A as 1.",
    update: 'Shifting the running result by 26 makes room for the new letter digit.',
    done: 'All letters are read, so the running result is the column number.',
  }
  const frame = (phase, activeLine, message, extra = {}) => frames.push({
    why: WHY[phase], compare: null,
    phase, activeLine, message, title,
    index: null, letter: null, value: null, before: result, result, ...extra,
  })

  frame('start', 2, `Start with result 0 for "${title}".`)
  for (let index = 0; index < title.length; index++) {
    const letter = title[index]
    frame('read', 3, `Read letter ${index + 1} of ${title.length}: '${letter}'.`, { index, letter })
    const value = letter.charCodeAt(0) - 'A'.charCodeAt(0) + 1
    frame('value', 4, `'${letter}' is position ${value} in the alphabet.`, { index, letter, value, compare: { left: { label: 'letter code', value: letter.charCodeAt(0) }, right: { label: 'code of A', value: 'A'.charCodeAt(0) }, op: '>=', verdict: 'At or after A, so the position is at least 1.' } })
    const before = result
    result = result * 26 + value
    frame('update', 5, `${before} × 26 + ${value} = ${result}.`, { index, letter, value, before })
  }
  frame('done', 6, `Done. "${title}" is column ${result}.`)
  return { input: title, result, frames }
}

export const code = [
  'FUNCTION titleToNumber(columnTitle)',
  '  result ← 0',
  '  FOR EACH letter IN columnTitle, from left to right',
  '    value ← position of letter in the alphabet (A = 1 … Z = 26)',
  '    result ← result × 26 + value',
  '  RETURN result',
]

export const python = `def title_to_number(column_title):
    result = 0
    for letter in column_title:
        value = ord(letter) - ord("A") + 1
        result = result * 26 + value
    return result`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
