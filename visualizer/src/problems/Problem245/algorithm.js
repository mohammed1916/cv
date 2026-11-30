// Shortest Word Distance III: one left-to-right pass that remembers the latest occurrence
// of each query word. When both query words are equal, the gap is between two occurrences.

export const phases = [
  { id: 'init', label: 'Start', description: 'Nothing seen yet: both latest positions are -1 and the best gap is infinity.' },
  { id: 'skip', label: 'Skip word', description: 'The current word is neither query word, so the state does not change.' },
  { id: 'mark', label: 'Remember position', description: 'Record the latest position for the matched word. No earlier partner exists yet.' },
  { id: 'pair', label: 'Measure gap', description: 'Pair the current position with the latest partner position and keep the smaller gap.' },
  { id: 'done', label: 'Return', description: 'Every word has been scanned; return the best gap.' },
]

// Unverified against the official statement (not in local-reference): 1 <= words.length <= 100000,
// words are 1 to 10 lowercase letters, and word1 and word2 both occur in words (they may be equal).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: [words, word1, word2].')
  }
  if (!Array.isArray(value) || value.length !== 3) throw new Error('Input must be [words, word1, word2].')
  const [words, word1, word2] = value
  if (!Array.isArray(words) || words.length < 1 || words.length > 100000) {
    throw new Error('words must be an array of 1 to 100000 entries.')
  }
  if (!words.every(word => typeof word === 'string' && /^[a-z]{1,10}$/.test(word))) {
    throw new Error('Every word must be 1 to 10 lowercase letters.')
  }
  if (typeof word1 !== 'string' || typeof word2 !== 'string') throw new Error('word1 and word2 must be strings.')
  if (!words.includes(word1) || !words.includes(word2)) throw new Error('Both query words must appear in words.')
  return { words, word1, word2 }
}

export function buildTrace(parsed) {
  const { words, word1, word2 } = parsed
  const frames = []
  let last1 = -1
  let last2 = -1
  let best = Infinity

  // Each frame is a complete snapshot of the two latest positions and the best gap.
  const emit = fields => frames.push({
    word1,
    word2,
    i: null,
    w: null,
    pair: null,
    ...fields,
    last1,
    last2,
    best: Number.isFinite(best) ? best : null,
  })

  emit({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until every word has been read, then return the best gap. Nothing has been read yet, so neither role has a latest position and there is no gap to report.', compare: null, message: 'Start with no latest positions and best = infinity.' })

  const gapCompare = (gap, bestBefore) => ({
    left: { label: 'Gap now', value: gap },
    right: { label: 'Best before', value: Number.isFinite(bestBefore) ? bestBefore : 'infinity' },
    op: gap < bestBefore ? '<' : '>=',
    verdict: gap < bestBefore ? 'Smaller, so it becomes the best.' : 'Not smaller, so the best stays.',
  })

  words.forEach((w, i) => {
    if (word1 === word2 && w === word1) {
      const previous = last1
      last1 = i
      if (previous !== -1) {
        const bestBefore = best
        best = Math.min(best, i - previous)
        emit({ phase: 'pair', activeLine: 5, i, w, pair: [previous, i],
          why: `'${w}' at ${i} is another occurrence of the same query word. The latest earlier one is at ${previous}, so the gap is ${i - previous}.`,
          compare: gapCompare(i - previous, bestBefore),
          message: `'${w}' at ${previous} and ${i} are two distinct occurrences: gap ${i - previous}.` })
      } else {
        emit({ phase: 'mark', activeLine: 6, i, w,
          why: `'${w}' at ${i} is the first occurrence seen. There is no earlier one to pair with, so it is only remembered.`,
          compare: { left: { label: 'Latest partner', value: -1 }, right: { label: 'Empty marker', value: -1 }, op: '=', verdict: 'No partner yet, so there is no gap to measure.' },
          message: `First occurrence of '${w}' at ${i}. Remember it as the partner for the next one.` })
      }
    } else if (w === word1) {
      last1 = i
      if (last2 !== -1) {
        const bestBefore = best
        best = Math.min(best, i - last2)
        emit({ phase: 'pair', activeLine: 8, i, w, pair: [last2, i],
          why: `'${word1}' at ${i} is role 1, and the latest role 2 word is at ${last2}. Their gap is ${i - last2}.`,
          compare: gapCompare(i - last2, bestBefore),
          message: `'${word1}' at ${i} pairs with '${word2}' at ${last2}: gap ${i - last2}.` })
      } else {
        emit({ phase: 'mark', activeLine: 8, i, w,
          why: `'${word1}' at ${i} is role 1, but no '${word2}' has been seen yet. It is remembered for later.`,
          compare: { left: { label: 'Latest role 2', value: -1 }, right: { label: 'Empty marker', value: -1 }, op: '=', verdict: 'No partner yet, so there is no gap to measure.' },
          message: `'${word1}' at ${i}; no '${word2}' seen yet to pair with.` })
      }
    } else if (w === word2) {
      last2 = i
      if (last1 !== -1) {
        const bestBefore = best
        best = Math.min(best, i - last1)
        emit({ phase: 'pair', activeLine: 10, i, w, pair: [last1, i],
          why: `'${word2}' at ${i} is role 2, and the latest role 1 word is at ${last1}. Their gap is ${i - last1}.`,
          compare: gapCompare(i - last1, bestBefore),
          message: `'${word2}' at ${i} pairs with '${word1}' at ${last1}: gap ${i - last1}.` })
      } else {
        emit({ phase: 'mark', activeLine: 10, i, w,
          why: `'${word2}' at ${i} is role 2, but no '${word1}' has been seen yet. It is remembered for later.`,
          compare: { left: { label: 'Latest role 1', value: -1 }, right: { label: 'Empty marker', value: -1 }, op: '=', verdict: 'No partner yet, so there is no gap to measure.' },
          message: `'${word2}' at ${i}; no '${word1}' seen yet to pair with.` })
      }
    } else {
      emit({ phase: 'skip', activeLine: 3, i, w,
        why: `'${w}' at ${i} matches neither query word, so it cannot form a pair. The latest positions stay as they are.`,
        compare: { left: { label: 'Word', value: w }, right: { label: 'Query words', value: `${word1}, ${word2}` }, op: '≠', verdict: 'Neither matches, so skip it.' },
        message: `'${w}' is not a query word; nothing changes.` })
    }
  })

  emit({ phase: 'done', activeLine: 11, compare: null,
    why: `The loop stops here because every index from 0 to ${words.length - 1} has been scanned. The best gap found is ${Number.isFinite(best) ? best : 'none'}.`,
    message: `Return ${best}.` })
  return { input: parsed, result: best, frames }
}

export const code = [
  'FUNCTION shortestWordDistance(words, word1, word2)',
  '  last1 ← -1; last2 ← -1; best ← infinity',
  '  FOR i, w IN words',
  '    IF word1 = word2 AND w = word1 THEN',
  '      IF last1 ≠ -1 THEN best ← min(best, i − last1)',
  '      last1 ← i',
  '    ELSE IF w = word1 THEN',
  '      last1 ← i; IF last2 ≠ -1 THEN best ← min(best, i − last2)',
  '    ELSE IF w = word2 THEN',
  '      last2 ← i; IF last1 ≠ -1 THEN best ← min(best, i − last1)',
  '  RETURN best',
]

export const python = `def shortest_word_distance(words, word1, word2):
    last1 = -1
    last2 = -1
    best = float('inf')
    for i, w in enumerate(words):
        if word1 == word2 and w == word1:
            if last1 != -1:
                best = min(best, i - last1)
            last1 = i
        elif w == word1:
            last1 = i
            if last2 != -1:
                best = min(best, i - last2)
        elif w == word2:
            last2 = i
            if last1 != -1:
                best = min(best, i - last1)
    return best`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 9, 7: 10, 8: 11, 9: 14, 10: 15, 11: 18 }
