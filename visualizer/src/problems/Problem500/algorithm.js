// A word qualifies when every one of its letters lies on the same keyboard row.
// Letters are compared case-insensitively, so "Alaska" and "alaska" behave alike.

export const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

export const phases = [
  { id: 'init', label: 'Set up rows', description: 'Load the three keyboard rows as letter sets and start with an empty result.' },
  { id: 'check_word', label: 'Read word', description: 'Take the next word and lowercase it for comparison.' },
  { id: 'check_letter', label: 'Check letter', description: 'Test one letter of the word against the row being tried. A miss ends this row.' },
  { id: 'found', label: 'Word fits', description: 'Every letter is on this row, so keep the word and move to the next one.' },
  { id: 'reject', label: 'No row fits', description: 'No single row holds every letter, so the word is skipped.' },
  { id: 'done', label: 'Complete', description: 'Return the words that fit on one row, in input order.' },
]

// Official constraints (checked against the local statement copy): 1 <= words.length <= 20,
// 1 <= words[i].length <= 100, and every word uses English letters only, in either case.
// The empty list is accepted as an authored boundary case, not as an official input.
export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the words as a JSON array of strings, for example ["Alaska","dad"].')
  }
  if (!Array.isArray(words) || words.some(word => typeof word !== 'string')) throw new Error('The input must be an array of strings.')
  if (words.length > 20) throw new Error('The problem allows at most 20 words.')
  for (const word of words) {
    if (word.length < 1 || word.length > 100) throw new Error('Each word must have between 1 and 100 characters.')
    if (!/^[A-Za-z]+$/.test(word)) throw new Error('Words may use only English letters.')
  }
  return words
}

export function buildTrace(words) {
  const frames = []
  const result = []
  const verdicts = words.map(() => 'pending')
  const push = fields => frames.push({
    wordIndex: null, word: null, lower: null, rowIndex: null, letterIndex: null, letterOk: null, why: null, compare: null,
    ...fields,
    result: [...result],
    verdicts: [...verdicts],
  })

  if (words.length === 0) {
    push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until every word has been checked. An empty list has no words, so the outer loop never runs.', message: 'Empty list: no words to check.' })
    push({ phase: 'done', activeLine: 9, why: 'The loop stops here before it starts because there are no words. The result is empty.', message: 'Done. The result is empty.' })
    return { input: words, result: [], frames }
  }

  push({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it until every one of the ${words.length} word(s) has been checked. The three keyboard rows are loaded first, so each word can be tested against them.`,
    message: 'Load the three keyboard rows as letter sets.' })

  words.forEach((word, wordIndex) => {
    const lower = word.toLowerCase()
    push({ phase: 'check_word', activeLine: 5, wordIndex, word, lower,
      why: `Word ${wordIndex + 1} is "${word}". Lowercasing it to "${lower}" makes the test ignore case, so "A" and "a" count as the same key.`,
      message: `Read "${word}" and lowercase it to "${lower}".` })

    let fits = -1
    for (let rowIndex = 0; rowIndex < KEYBOARD_ROWS.length && fits < 0; rowIndex++) {
      const row = KEYBOARD_ROWS[rowIndex]
      let every = true
      for (let letterIndex = 0; letterIndex < lower.length; letterIndex++) {
        const ok = row.includes(lower[letterIndex])
        push({ phase: 'check_letter', activeLine: 7, wordIndex, word, lower, rowIndex, letterIndex, letterOk: ok,
          why: ok
            ? `Row ${rowIndex + 1} is "${row}". Letter "${lower[letterIndex]}" of "${lower}" is in it, so the check moves on to the next letter.`
            : `Row ${rowIndex + 1} is "${row}". Letter "${lower[letterIndex]}" is not in it, so this row cannot hold all of "${lower}".`,
          compare: { left: { label: `Letter "${lower[letterIndex]}"`, value: lower[letterIndex] }, right: { label: `Row ${rowIndex + 1}`, value: row }, op: ok ? '=' : '≠', verdict: ok ? 'The letter is on this row.' : 'The letter is missing, so this row fails.' },
          message: ok
            ? `Row ${rowIndex + 1}: "${lower[letterIndex]}" is on this row.`
            : `Row ${rowIndex + 1}: "${lower[letterIndex]}" is not on this row, so try the next row.` })
        if (!ok) {
          every = false
          push({ phase: 'check_letter', activeLine: 7, wordIndex, word, lower, rowIndex, letterIndex, letterOk: false,
            why: `The letter loop stops here early because "${lower[letterIndex]}" is missing from row ${rowIndex + 1}. There is no need to test the rest of "${lower}" on this row.`,
            message: `Stop checking row ${rowIndex + 1} for "${word}".` })
          break
        }
      }
      if (every) fits = rowIndex
    }

    if (fits >= 0) {
      result.push(word)
      verdicts[wordIndex] = 'accepted'
      push({ phase: 'found', activeLine: 8, wordIndex, word, lower, rowIndex: fits,
        why: `Every letter of "${lower}" is on row ${fits + 1}. The row loop breaks here, because one row is enough, and "${word}" is kept.`,
        message: `"${word}" fits on row ${fits + 1}, so it is kept.` })
    } else {
      verdicts[wordIndex] = 'rejected'
      push({ phase: 'reject', activeLine: 6, wordIndex, word, lower,
        why: `All three rows have been tried for "${lower}" and each one misses a letter. No row holds every letter, so the word is skipped.`,
        message: `No single row holds every letter of "${word}", so it is skipped.` })
    }
  })

  push({ phase: 'done', activeLine: 9,
    why: `The loop stops here because all ${words.length} word(s) have been checked. ${result.length} of them fit on one row, and they are returned in input order.`,
    message: `Done. ${result.length} of ${words.length} word(s) fit on one row.` })
  return { input: words, result: [...result], frames }
}

export const code = [
  'FUNCTION findWords(words)',
  '  rows ← letter sets of the three keyboard rows',
  '  result ← empty list',
  '  FOR EACH word IN words',
  '    lower ← lowercase(word)',
  '    FOR EACH row IN rows',
  '      IF every letter of lower is in row THEN',
  '        APPEND word TO result, then BREAK out of the row loop',
  '  RETURN result',
]

export const python = `def find_words(words):
    rows = [set("qwertyuiop"), set("asdfghjkl"), set("zxcvbnm")]
    result = []
    for word in words:
        lower = word.lower()
        for row in rows:
            if all(ch in row for ch in lower):
                result.append(word)
                break
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10 }
