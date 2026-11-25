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

  push({ phase: 'init', activeLine: 2, i: null, j: null, char: null, mirror: null, verdict: null,
    message: `Check ${n} words as a square. Row k must equal column k.` })

  rows:
  for (let i = 0; i < n; i++) {
    push({ phase: 'row', activeLine: 3, i, j: null, char: null, mirror: null, verdict: null,
      message: `Row ${i}: "${words[i]}".` })
    for (let j = 0; j < words[i].length; j++) {
      const char = words[i][j]
      if (j >= n || i >= words[j].length) {
        push({ phase: 'shape_fail', activeLine: 5, i, j, char, mirror: null, verdict: 'missing',
          message: `Cell (${i}, ${j}) = '${char}' has no mirror at (${j}, ${i}). Not a square.` })
        result = false
        break rows
      }
      const mirror = words[j][i]
      push({ phase: 'check_cell', activeLine: 6, i, j, char, mirror, verdict: 'pending',
        message: `Compare (${i}, ${j}) = '${char}' with its mirror (${j}, ${i}) = '${mirror}'.` })
      if (char !== mirror) {
        push({ phase: 'mismatch', activeLine: 6, i, j, char, mirror, verdict: 'differ',
          message: `'${char}' differs from '${mirror}'. Not a word square.` })
        result = false
        break rows
      }
      push({ phase: 'match', activeLine: 6, i, j, char, mirror, verdict: 'same',
        message: `'${char}' matches. Keep going.` })
    }
  }

  push({ phase: 'done', activeLine: 7, i: null, j: null, char: null, mirror: null, verdict: null,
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
