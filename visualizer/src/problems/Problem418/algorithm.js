// Greedy line filling: keep placing the next word in the current row while it fits, and wrap to the first word
// each time the sentence is completed.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the first word of the sentence with no sentences counted yet.' },
  { id: 'row', label: 'Start row', description: 'Each row starts with the full width available.' },
  { id: 'place', label: 'Place word', description: 'The next word fits in the remaining width, so place it followed by one space.' },
  { id: 'wrap', label: 'Sentence complete', description: 'The last word was placed, so the next word starts the sentence again and one full sentence is counted.' },
  { id: 'stop', label: 'Row full', description: 'The next word does not fit in the remaining width, so the row ends. A word is never split.' },
  { id: 'done', label: 'Complete', description: 'Return how many times the sentence fits.' },
]

// Official constraints (not yet verified against a raw statement, see the README note in the local reference):
// 1 <= sentence.length <= 100, 1 <= word length <= 10, 1 <= rows, cols <= 20000.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object such as {"sentence":["ab","cd"],"rows":2,"cols":8}.')
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('Input must be a JSON object such as {"sentence":["ab","cd"],"rows":2,"cols":8}.')
  }
  const { sentence, rows, cols } = value
  if (!Array.isArray(sentence) || sentence.some(word => typeof word !== 'string')) throw new Error('sentence must be an array of words.')
  if (sentence.length < 1 || sentence.length > 100) throw new Error('sentence must have between 1 and 100 words.')
  if (sentence.some(word => word.length < 1 || word.length > 10)) throw new Error('Each word must have between 1 and 10 characters.')
  if (!Number.isInteger(rows) || rows < 1 || rows > 20000) throw new Error('rows must be an integer from 1 to 20000.')
  if (!Number.isInteger(cols) || cols < 1 || cols > 20000) throw new Error('cols must be an integer from 1 to 20000.')
  return { sentence, rows, cols }
}

// Unrestricted solver (used by the tests as the reference behaviour of the algorithm).
export function solve({ sentence, rows, cols }) {
  let idx = 0
  let count = 0
  for (let row = 0; row < rows; row++) {
    let remaining = cols
    while (true) {
      const length = sentence[idx].length
      if (length > remaining) break
      remaining -= length + 1
      idx += 1
      if (idx === sentence.length) {
        idx = 0
        count += 1
      }
    }
  }
  return count
}

// Visual limit (not a solver limit): frames keep the current row and the last few rows.
export const VISUAL_ROW_LIMIT = 40
export const VISUAL_COL_LIMIT = 60

export function buildTrace(input) {
  const { sentence, rows, cols } = input
  if (rows > VISUAL_ROW_LIMIT || cols > VISUAL_COL_LIMIT) {
    throw new Error(`Visual trace limit: this view draws up to ${VISUAL_ROW_LIMIT} rows and ${VISUAL_COL_LIMIT} columns.`)
  }
  const frames = []
  const recent = []
  let idx = 0
  let count = 0
  let row = null
  let remaining = cols
  let rowWords = []
  const push = fields => frames.push({ word: null, fits: null, ...fields, row, idx, count, remaining, rowWords: [...rowWords], recent: recent.slice() })

  push({ phase: 'init', activeLine: 2, why: `We fill the screen one row at a time and repeat until all ${rows} rows are full, placing words from the sentence in order. Here the next word is "${sentence[0]}", word 1 of ${sentence.length}, and no sentence is counted yet.`, compare: null, message: `Fit the sentence on ${rows} rows of width ${cols}.` })

  for (let r = 0; r < rows; r++) {
    row = r
    remaining = cols
    rowWords = []
    push({ phase: 'row', activeLine: 4, why: `Row ${r + 1} starts empty, so all ${cols} columns are free. The word pointer is still at word ${idx + 1} of ${sentence.length}, so the row continues the sentence from where the last row stopped.`, compare: null, message: `Row ${r + 1}: full width ${cols} available.` })

    while (true) {
      const word = sentence[idx]
      if (word.length > remaining) {
        push({ phase: 'stop', word, fits: false, activeLine: 6,
          why: `The loop stops here because "${word}" needs ${word.length} columns and only ${remaining} remain. A word is never split, so row ${r + 1} ends and the next row starts with the same word.`,
          compare: { left: { label: 'Word length', value: word.length }, right: { label: 'Remaining width', value: remaining }, op: '>', verdict: 'Does not fit, so the row ends.' },
          message: `"${word}" needs ${word.length} columns but only ${remaining} remain, so row ${r + 1} ends.` })
        break
      }
      remaining -= word.length + 1
      rowWords = [...rowWords, word]
      idx += 1
      const wrapped = idx === sentence.length
      if (wrapped) idx = 0
      push({ phase: 'place', word, fits: true, activeLine: 7,
        why: `"${word}" needs ${word.length} columns and the row had ${remaining + word.length + 1} free before it. It fits, so it is placed and one space follows. ${remaining} columns remain for the next word.`,
        compare: { left: { label: 'Word length', value: word.length }, right: { label: 'Remaining width', value: remaining + word.length + 1 }, op: '<=', verdict: 'Fits, so place it.' },
        message: `Place "${word}". ${remaining} columns remain in this row.` })
      if (wrapped) {
        count += 1
        push({ phase: 'wrap', word, fits: true, activeLine: 8,
          why: `The word "${word}" was the last word of the sentence, so the pointer wraps back to word 1 and one full sentence is counted. The count is now ${count}.`, compare: null, message: `Sentence complete. Count is ${count}.` })
      }
    }

    recent.push({ row: r + 1, text: rowWords.join(' '), remaining })
    if (recent.length > 6) recent.shift()
  }

  push({ phase: 'done', activeLine: 9,
    why: `The loop stops here because all ${rows} rows have been filled. The screen holds ${count} complete sentence${count === 1 ? '' : 's'}.`, compare: null, message: `Done. The sentence fits ${count} times.` })
  return { input, result: count, frames }
}

export const code = [
  'FUNCTION wordsTyping(sentence, rows, cols)',
  '  idx ← 0; count ← 0',
  '  FOR row FROM 1 TO rows',
  '    remaining ← cols',
  '    WHILE TRUE',
  '      IF length(sentence[idx]) > remaining THEN BREAK',
  '      remaining ← remaining - length(sentence[idx]) - 1; idx ← idx + 1',
  '      IF idx = length(sentence) THEN idx ← 0 and count ← count + 1',
  '  RETURN count',
]

export const python = `def words_typing(sentence, rows, cols):
    idx = 0
    count = 0
    for _ in range(rows):
        remaining = cols
        while True:
            word_len = len(sentence[idx])
            if word_len > remaining:
                break
            remaining -= word_len + 1
            idx += 1
            if idx == len(sentence):
                idx = 0
                count += 1
    return count`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 10, 8: 12, 9: 15 }
