// Bijective base-26: subtract one, take the remainder mod 26 as the letter for the rightmost open
// position, then divide by 26 to move one place left.
export const phases = [
  { id: 'start', label: 'Start', description: 'Start with the column number and an empty list of letters.' },
  { id: 'check', label: 'Loop test', description: 'Keep writing letters while a value is left to convert.' },
  { id: 'shift', label: 'Shift to zero', description: 'Subtract one so that A counts as 0 and Z as 25 before taking the remainder.' },
  { id: 'letter', label: 'Write letter', description: 'The remainder after dividing by 26 chooses the letter for this position.' },
  { id: 'divide', label: 'Divide', description: 'Divide by 26 to move one position to the left.' },
  { id: 'done', label: 'Result', description: 'The letters were written right to left, so reverse them to read the title.' },
]

// Official constraint: 1 <= columnNumber <= 2^31 - 1 (verified against local-reference/leetcode/raw/excel-sheet-column-title.json).
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('Enter one whole number from 1 to 2147483647.')
  const value = Number(raw)
  if (value < 1 || value > 2147483647) throw new Error('Enter one whole number from 1 to 2147483647.')
  return value
}

export function buildTrace(columnNumber) {
  const frames = []
  const letters = [] // rightmost letter first, exactly as it is written
  let work = columnNumber
  const WHY = {
    start: 'The title is built one letter at a time, starting from the rightmost position.',
    check: 'The loop continues while a value is left to convert into letters.',
    shift: 'Subtracting one makes A stand for 0, so the remainder maps cleanly onto the 26 letters.',
    letter: 'The remainder after dividing by 26 picks the letter for the current position.',
    divide: 'Dividing by 26 removes the position just written and moves to the next one to the left.',
    done: 'The letters were written right to left, so reversing them gives the title.',
  }
  const frame = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, work, digit: null, letter: null, why: WHY[phase], compare: null, ...extra,
    letters: [...letters], title: [...letters].reverse().join(''),
  })

  frame('start', 2, `Column ${columnNumber}: start with no letters.`)
  for (;;) {
    frame('check', 3, work > 0 ? `${work} is above zero, so another letter is needed.` : 'Nothing is left, so the loop ends.', {
      compare: { left: { label: 'Remaining value', value: work }, right: { label: 'Zero', value: 0 }, op: work > 0 ? '>' : '<=', verdict: work > 0 ? 'Above zero, so write another letter.' : 'Not above zero, so the loop ends.' },
    })
    if (work <= 0) break
    work -= 1
    frame('shift', 4, `Subtract one: the value is now ${work}.`)
    const digit = work % 26
    const letter = String.fromCharCode(65 + digit)
    letters.push(letter)
    frame('letter', 5, `${work} mod 26 = ${digit}, so write ${letter} on the left of the letters so far.`, { digit, letter })
    work = Math.floor(work / 26)
    frame('divide', 6, work === 0 ? 'Divide by 26: nothing is left to the left.' : `Divide by 26: ${work} is what remains for the letters to the left.`)
  }
  const title = [...letters].reverse().join('')
  frame('done', 7, `Reverse the letters to read ${title}.`)
  return { input: columnNumber, result: title, frames }
}

export const code = [
  'FUNCTION columnTitle(columnNumber)',
  '  letters ← empty list',
  '  WHILE columnNumber > 0',
  '    columnNumber ← columnNumber − 1',
  "    APPEND 'A' + (columnNumber mod 26) TO letters",
  '    columnNumber ← floor(columnNumber / 26)',
  '  RETURN letters in reverse order, joined as text',
]

export const python = `def convert_to_title(column_number):
    letters = []
    while column_number > 0:
        column_number -= 1
        letters.append(chr(ord("A") + column_number % 26))
        column_number //= 26
    return "".join(reversed(letters))`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
