// Backtracking over rows. Row r must equal column r, so its first r letters are
// fixed by the rows already placed: square[j][r] for every j < r. A prefix index
// lists the words that can fill the row.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty square and no results.' },
  { id: 'index', label: 'Index prefixes', description: 'Map every prefix of every word to the words that start with it.' },
  { id: 'choose', label: 'Forced prefix', description: 'Read the letters the current row must start with from the columns, then list matching words.' },
  { id: 'place', label: 'Place word', description: 'Try one candidate word as the next row.' },
  { id: 'record', label: 'Complete square', description: 'Every row is placed, so store a copy of the square.' },
  { id: 'backtrack', label: 'Remove row', description: 'Remove the last row and try the next candidate.' },
  { id: 'done', label: 'Complete', description: 'Return every word square found.' },
]

// Input: a JSON array of distinct words that all have the same length.
// Verified locally from the source note: words are distinct and of equal length.
// Visual limit (not a solver limit): the animation shows at most 8 words of at most 5 letters.
const VISUAL_MAX_WORDS = 8
const VISUAL_MAX_LENGTH = 5

export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Words must be a JSON array of strings, for example ["ab","ba"].')
  }
  if (!Array.isArray(words) || words.some(word => typeof word !== 'string')) throw new Error('Words must be an array of strings.')
  if (words.length === 0) throw new Error('Give at least one word.')
  if (words.some(word => !/^[a-z]+$/.test(word))) throw new Error('Each word must use only lowercase letters a-z.')
  const length = words[0].length
  if (words.some(word => word.length !== length)) throw new Error('All words must have the same length.')
  if (new Set(words).size !== words.length) throw new Error('Words must be distinct.')
  if (words.length > VISUAL_MAX_WORDS) throw new Error(`The visual keeps at most ${VISUAL_MAX_WORDS} words.`)
  if (length > VISUAL_MAX_LENGTH) throw new Error(`The visual keeps words of at most ${VISUAL_MAX_LENGTH} letters.`)
  return words
}

export function buildTrace(words) {
  const frames = []
  const n = words.length === 0 ? 0 : words[0].length
  const index = new Map()
  const square = []
  const results = []

  const push = fields => frames.push({
    square: [...square],
    results: results.map(sq => [...sq]),
    n,
    row: fields.row ?? null,
    prefix: fields.prefix ?? null,
    candidates: fields.candidates ?? [],
    candidate: fields.candidate ?? null,
    ...fields,
  })

  if (words.length === 0) {
    push({ phase: 'init', activeLine: 2, message: 'No words: the answer is the empty list.' })
    push({ phase: 'done', activeLine: 7, message: 'Done. 0 word squares.' })
    return { input: words, result: [], frames }
  }

  push({ phase: 'init', activeLine: 5, message: `Start: ${words.length} words of length ${n}, empty square.` })

  for (const word of words) {
    for (let end = 0; end <= n; end++) {
      const key = word.slice(0, end)
      if (!index.has(key)) index.set(key, [])
      index.get(key).push(word)
    }
  }
  push({ phase: 'index', activeLine: 4, message: `Indexed ${index.size} prefixes across ${words.length} words.` })

  function build(row) {
    if (row === n) {
      results.push([...square])
      push({ phase: 'record', row, activeLine: 9, message: `Square complete: [${square.map(w => `"${w}"`).join(', ')}].` })
      return
    }
    let prefix = ''
    for (let j = 0; j < row; j++) prefix += square[j][row]
    const candidates = index.get(prefix) ?? []
    push({ phase: 'choose', row, prefix, candidates, activeLine: 10,
      message: `Row ${row}: the column letters force prefix "${prefix}", so ${candidates.length} word(s) fit.` })
    for (const word of candidates) {
      square.push(word)
      push({ phase: 'place', row, prefix, candidates, candidate: word, activeLine: 12,
        message: `Place "${word}" as row ${row}.` })
      build(row + 1)
      square.pop()
      push({ phase: 'backtrack', row, prefix, candidates, candidate: word, activeLine: 14,
        message: `Remove "${word}" from row ${row}; try the next candidate.` })
    }
  }

  build(0)
  push({ phase: 'done', activeLine: 7, message: `Done. ${results.length} word square(s).` })
  return { input: words, result: results.map(sq => [...sq]), frames }
}

export const code = [
  'FUNCTION wordSquares(words)',
  '  IF words is empty THEN RETURN []',
  '  n ← length of words[0]',
  '  index ← map from each prefix of every word to the words that start with it',
  '  square ← empty list; results ← empty list',
  '  CALL build(0)',
  '  RETURN results',
  'FUNCTION build(row)',
  '  IF row = n THEN ADD a copy of square TO results; RETURN',
  '  prefix ← square[j][row] for every j < row, in order',
  '  FOR EACH w IN index[prefix]',
  '    APPEND w TO square',
  '    CALL build(row + 1)',
  '    REMOVE the last word FROM square',
]

export const python = `def word_squares(words):
    if not words:
        return []
    n = len(words[0])
    index = {}
    for word in words:
        for end in range(n + 1):
            index.setdefault(word[:end], []).append(word)
    square = []
    results = []
    def build(row):
        if row == n:
            results.append(list(square))
            return
        prefix = ''.join(square[j][row] for j in range(row))
        for word in index.get(prefix, []):
            square.append(word)
            build(row + 1)
            square.pop()
    build(0)
    return results`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 9, 6: 20, 7: 21, 8: 11, 9: 12, 10: 15, 11: 16, 12: 17, 13: 18, 14: 19 }
