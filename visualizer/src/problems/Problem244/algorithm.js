// Shortest Word Distance II: index every word's positions once, then answer a query by
// merging the two sorted position lists with one pointer each.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty word-to-positions index.' },
  { id: 'index', label: 'Index word', description: 'Append the current position to the sorted list for its word.' },
  { id: 'query', label: 'Load lists', description: 'Load the two sorted position lists and point both pointers at their first entries.' },
  { id: 'compare', label: 'Compare pair', description: 'Measure the gap between the two pointed positions and keep the smallest gap.' },
  { id: 'advance', label: 'Advance pointer', description: 'Move the pointer at the smaller position. Moving the larger one can never shrink the gap yet.' },
  { id: 'done', label: 'Return', description: 'One list is exhausted, so return the smallest gap found.' },
]

// Unverified against the official statement (not in local-reference): 1 <= words.length <= 30000,
// words are 1 to 10 lowercase letters, word1 and word2 both occur in words and differ.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: [words, word1, word2].')
  }
  if (!Array.isArray(value) || value.length !== 3) throw new Error('Input must be [words, word1, word2].')
  const [words, word1, word2] = value
  if (!Array.isArray(words) || words.length < 1 || words.length > 30000) {
    throw new Error('words must be an array of 1 to 30000 entries.')
  }
  if (!words.every(word => typeof word === 'string' && /^[a-z]{1,10}$/.test(word))) {
    throw new Error('Every word must be 1 to 10 lowercase letters.')
  }
  if (typeof word1 !== 'string' || typeof word2 !== 'string') throw new Error('word1 and word2 must be strings.')
  if (word1 === word2) throw new Error('word1 and word2 must differ here. Equal words are a separate variant (Problem 245).')
  if (!words.includes(word1) || !words.includes(word2)) throw new Error('Both query words must appear in words.')
  return { words, word1, word2 }
}

export function buildTrace(parsed) {
  const { words, word1, word2 } = parsed
  const frames = []
  const positions = new Map()
  let best = Infinity
  let p = 0
  let q = 0

  // Each frame is a complete snapshot: copies of the two lists, the pointers and the best gap so far.
  const emit = fields => frames.push({
    word1,
    word2,
    i: null,
    word: null,
    pair: null,
    p: null,
    q: null,
    why: null,
    compare: null,
    ...fields,
    best: Number.isFinite(best) ? best : null,
    a: [...(positions.get(word1) ?? [])],
    b: [...(positions.get(word2) ?? [])],
  })

  emit({ phase: 'init', activeLine: 3, why: 'We do this step and repeat it until every word has been indexed. Then each query walks two sorted position lists. Here the index is still empty.', message: 'Start with an empty index from each word to its positions.' })

  words.forEach((word, i) => {
    if (!positions.has(word)) positions.set(word, [])
    positions.get(word).push(i)
    emit({ phase: 'index', activeLine: 5, i, word, why: `Position ${i} is the next occurrence of '${word}'. Appending it keeps that word's list in increasing order, which the query relies on.`, message: `Index '${word}' at position ${i}.` })
  })

  const a = positions.get(word1)
  const b = positions.get(word2)
  p = 0
  q = 0
  emit({ phase: 'query', activeLine: 7, p, q, why: `'${word1}' has ${a.length} position${a.length === 1 ? '' : 's'} and '${word2}' has ${b.length}. Both lists are sorted, so the first entries are the earliest occurrences and both pointers start there.`, message: `Query '${word1}' and '${word2}': both lists are sorted, so start both pointers at their first entry.` })

  while (p < a.length && q < b.length) {
    const x = a[p]
    const y = b[q]
    best = Math.min(best, Math.abs(x - y))
    const op = x < y ? '<' : '>'
    emit({ phase: 'compare', activeLine: 9, p, q, pair: [x, y],
      why: `The two pointers sit on positions ${x} and ${y}. Their gap ${Math.abs(x - y)} is a candidate, so the best is updated if it is smaller.`,
      compare: { left: { label: `'${word1}' at`, value: x }, right: { label: `'${word2}' at`, value: y }, op, verdict: `Gap ${Math.abs(x - y)}. Best is now ${best}.` },
      message: `Positions ${x} and ${y} give gap ${Math.abs(x - y)}; best is now ${best}.` })
    if (x < y) {
      p += 1
      emit({ phase: 'advance', activeLine: 10, p, q, pair: [x, y],
        why: `${x} is behind ${y}. Every remaining '${word2}' position is at least ${y}, so pairing ${x} with a later partner can never give a smaller gap. Move the '${word1}' pointer on.`,
        compare: { left: { label: `'${word1}' at`, value: x }, right: { label: `'${word2}' at`, value: y }, op, verdict: 'The smaller position moves on.' },
        message: `${x} is the smaller position, so move the '${word1}' pointer on.` })
    } else {
      q += 1
      emit({ phase: 'advance', activeLine: 10, p, q, pair: [x, y],
        why: `${y} is at or behind ${x}. Every remaining '${word1}' position is at least ${x}, so pairing ${y} with a later partner can never give a smaller gap. Move the '${word2}' pointer on.`,
        compare: { left: { label: `'${word1}' at`, value: x }, right: { label: `'${word2}' at`, value: y }, op, verdict: 'The smaller position moves on.' },
        message: `${y} is the smaller or equal position, so move the '${word2}' pointer on.` })
    }
  }

  emit({ phase: 'done', activeLine: 11, p, q, why: `The loop stops here because one list has no entries left to pair. Every pair that remains would need a position past the end of a list, so the best gap found is the answer: ${best}.`, message: `One list is exhausted. Return ${best}.` })
  return { input: parsed, result: best, frames }
}

export const code = [
  'CLASS WordDistance',
  '  CONSTRUCTOR(wordsDict)',
  '    positions ← empty map from word to list of indices',
  '    FOR i, word IN wordsDict',
  '      APPEND i TO positions[word]',
  '  FUNCTION shortest(word1, word2)',
  '    a ← positions[word1]; b ← positions[word2]; p ← 0; q ← 0; best ← infinity',
  '    WHILE p < length(a) AND q < length(b)',
  '      best ← min(best, |a[p] − b[q]|)',
  '      IF a[p] < b[q] THEN p ← p + 1 ELSE q ← q + 1',
  '    RETURN best',
]

export const python = `class WordDistance:
    def __init__(self, words_dict):
        self.positions = {}
        for i, word in enumerate(words_dict):
            self.positions.setdefault(word, []).append(i)
    def shortest(self, word1, word2):
        a = self.positions[word1]
        b = self.positions[word2]
        p = q = 0
        best = float('inf')
        while p < len(a) and q < len(b):
            best = min(best, abs(a[p] - b[q]))
            if a[p] < b[q]:
                p += 1
            else:
                q += 1
        return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 11, 9: 12, 10: 13, 11: 17 }
