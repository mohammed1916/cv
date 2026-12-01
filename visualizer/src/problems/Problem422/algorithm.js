// Valid word square: the k-th word equals the k-th column, read top to bottom.
// Equivalently, every cell (i, j) that exists must have a mirror cell (j, i) holding the same letter.
// Official constraints for this problem are not verified against local-reference raw statements:
// the local raw file for the valid-word-square slug is missing, so the limits used here are the
// authored limits below (1 to 500 words, each 1 to 500 lowercase letters), labelled as unverified.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the number of words n. Rows are checked from the top.' },
  { id: 'row', label: 'Next row', description: 'Start checking row i, cell by cell from column 0.' },
  { id: 'check_cell', label: 'Check cell', description: 'Look at cell (i, j). Its mirror is (j, i). The mirror must exist.' },
  { id: 'shape_fail', label: 'Mirror missing', description: 'The mirror cell is outside the square or outside its word, so the answer is false.' },
  { id: 'match', label: 'Match', description: 'The cell and its mirror hold the same letter. Keep checking.' },
  { id: 'mismatch', label: 'Mismatch', description: 'The cell and its mirror differ, so the answer is false.' },
  { id: 'done', label: 'Complete', description: 'Every cell matched its mirror, so the answer is true.' },
]

export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter the words as a JSON array of strings, for example ["ab","bc"].')
  }
  if (!Array.isArray(words) || words.length < 1 || words.length > 500) throw new Error('The array needs between 1 and 500 words.')
  for (const word of words) {
    if (typeof word !== 'string' || word.length < 1 || word.length > 500) throw new Error('Each word needs between 1 and 500 characters.')
    if (!/^[a-z]+$/.test(word)) throw new Error('Use lowercase letters only.')
  }
  return words
}

export function buildTrace(words) {
  const frames = []
  const n = words.length
  const push = fields => frames.push({ n, ...fields })
  let result = true

  push({ phase: 'init', activeLine: 2, i: null, j: null, char: null, mirror: null, verdict: null, compare: null,
    why: `We check rows from the top, and repeat cell by cell until every cell has been compared with its mirror or a mismatch stops us. A valid square needs row k to equal column k, so the ${n} words must form a square and every cell (i, j) must match (j, i).`,
    message: `Check ${n} words as a square. Row k must equal column k.` })

  rows:
  for (let i = 0; i < n; i++) {
    push({ phase: 'row', activeLine: 3, i, j: null, char: null, mirror: null, verdict: null, compare: null,
      why: `Row ${i} is the word "${words[i]}" of length ${words[i].length}. Its cells are compared with the cells of column ${i} next, one at a time from column 0.`,
      message: `Row ${i}: "${words[i]}".` })
    for (let j = 0; j < words[i].length; j++) {
      const char = words[i][j]
      if (j >= n || i >= words[j].length) {
        push({ phase: 'shape_fail', activeLine: 5, i, j, char, mirror: null, verdict: 'missing',
          why: `The loop stops here because the mirror of (${i}, ${j}) does not exist: index ${j} is ${j >= n ? `at least the ${n} words` : `past the end of word ${j}`}. A square needs every cell to have a mirror, so the answer is false.`,
          compare: { left: { label: 'Row index j', value: j }, right: { label: 'Word count', value: n }, op: j >= n ? '>=' : '<', verdict: 'No mirror, so not a square.' },
          message: `Cell (${i}, ${j}) = '${char}' has no mirror at (${j}, ${i}). Not a square.` })
        result = false
        break rows
      }
      const mirror = words[j][i]
      push({ phase: 'check_cell', activeLine: 6, i, j, char, mirror, verdict: 'pending',
        why: `Cell (${i}, ${j}) holds '${char}'. Its mirror (${j}, ${i}) is the letter '${mirror}', which must be the same for the square to hold.`,
        compare: { left: { label: `(${i}, ${j})`, value: char }, right: { label: `Mirror (${j}, ${i})`, value: mirror }, op: char === mirror ? '==' : '!=', verdict: char === mirror ? 'Same letter, so keep checking.' : 'Different letters.' },
        message: `Compare (${i}, ${j}) = '${char}' with its mirror (${j}, ${i}) = '${mirror}'.` })
      if (char !== mirror) {
        push({ phase: 'mismatch', activeLine: 6, i, j, char, mirror, verdict: 'differ',
          why: `The loop stops here because '${char}' at (${i}, ${j}) differs from its mirror '${mirror}' at (${j}, ${i}). One mismatch is enough to rule out a word square, so the answer is false.`,
          compare: { left: { label: `(${i}, ${j})`, value: char }, right: { label: `Mirror (${j}, ${i})`, value: mirror }, op: '!=', verdict: 'Different, so not a word square.' },
          message: `'${char}' differs from '${mirror}'. Not a word square.` })
        result = false
        break rows
      }
      push({ phase: 'match', activeLine: 6, i, j, char, mirror, verdict: 'same',
        why: `'${char}' at (${i}, ${j}) equals its mirror '${mirror}' at (${j}, ${i}), so this pair is consistent. The loop moves to the next cell of row ${i}.`,
        compare: { left: { label: `(${i}, ${j})`, value: char }, right: { label: `Mirror (${j}, ${i})`, value: mirror }, op: '==', verdict: 'Same, so keep going.' },
        message: `'${char}' matches. Keep going.` })
    }
  }

  push({ phase: 'done', activeLine: 7, i: null, j: null, char: null, mirror: null, verdict: null, compare: null,
    why: result
      ? `The loop stops here because every row has been checked, and every cell matched its mirror. The words form a valid word square.`
      : `The loop stops here at the first failing cell, which is enough to decide. The words do not form a valid word square.`,
    message: result ? 'Done. Every cell matches its mirror: valid word square.' : 'Done. Not a valid word square.' })
  return { input: words, result, frames }
}

export const code = [
  'FUNCTION validWordSquare(words)',
  '  n ← length(words)',
  '  FOR i FROM 0 TO n − 1',
  '    FOR j FROM 0 TO length(words[i]) − 1',
  '      IF j ≥ n OR i ≥ length(words[j]) THEN RETURN false',
  '      IF words[i][j] ≠ words[j][i] THEN RETURN false',
  '  RETURN true',
]

export const python = `def valid_word_square(words):
    n = len(words)
    for i in range(n):
        for j in range(len(words[i])):
            if j >= n or i >= len(words[j]):
                return False
            if words[i][j] != words[j][i]:
                return False
    return True`

// Pseudocode line -> Python line, so Python highlights follow the same check.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9 }
