// One pass: remember the latest index of each target word. Whenever both have been seen, measure their gap.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with no index for either word and an infinite best distance.' },
  { id: 'scan', label: 'Read next word', description: 'Look at the word at index i.' },
  { id: 'match1', label: 'Word 1 found', description: 'This word is word1, so remember its index as the latest occurrence.' },
  { id: 'match2', label: 'Word 2 found', description: 'This word is word2, so remember its index as the latest occurrence.' },
  { id: 'measure', label: 'Measure gap', description: 'Once both words have appeared, the distance between their latest indexes is a candidate for the best.' },
  { id: 'done', label: 'Complete', description: 'Return the smallest gap seen.' },
]

// Input shape: {"words": [...], "word1": "...", "word2": "..."}. Structural rule: word1 and word2 are different
// and both occur in words. The numeric bounds of the official problem are NOT verified here. Visual limit: 12 words.
export const VISUAL_MAX_WORDS = 12

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"words": ["a", "b"], "word1": "a", "word2": "b"}.')
  const { words, word1, word2 } = input
  if (!Array.isArray(words) || words.length < 1 || !words.every(word => typeof word === 'string')) throw new Error('words must be a non-empty list of strings.')
  if (typeof word1 !== 'string' || typeof word2 !== 'string') throw new Error('word1 and word2 must be strings.')
  if (word1 === word2) throw new Error('word1 and word2 must be different words.')
  if (!words.includes(word1) || !words.includes(word2)) throw new Error('Both word1 and word2 must occur in words.')
  if (words.length > VISUAL_MAX_WORDS) throw new Error(`Visual limit: at most ${VISUAL_MAX_WORDS} words can be drawn here.`)
  return { words, word1, word2 }
}

export function buildTrace({ words, word1, word2 }) {
  const frames = []
  let index1 = -1
  let index2 = -1
  let best = null
  const snap = (phase, activeLine, message, fields = {}) => frames.push({
    phase, activeLine, message, i: -1, index1, index2, best, ...fields,
  })

  snap('start', 2, `Start with no index for ${word1} or ${word2}.`, { why: `We read the list one word at a time and repeat until the list ends. Each word is checked against word1 and word2, and a gap is measured once both words have appeared. Nothing has been read yet, so both latest indexes are -1 and the best is not set.` })

  for (let i = 0; i < words.length; i++) {
    snap('scan', 4, `Read words[${i}] = "${words[i]}".`, { i, why: `We read words[${i}] = "${words[i]}" and check whether it is word1 or word2.` })
    if (words[i] === word1) {
      index1 = i
      snap('match1', 5, `"${word1}" is word1, so its latest index is ${i}.`, { i, index1, index2,
        why: `"${word1}" matches word1, so we replace the latest index of word1 with ${i}. Only the nearest occurrence matters for the gap.`,
        compare: { left: { label: 'words[i]', value: words[i] }, right: { label: 'word1', value: word1 }, op: '=', verdict: 'Equal, so this is word1.' } })
    } else if (words[i] === word2) {
      index2 = i
      snap('match2', 6, `"${word2}" is word2, so its latest index is ${i}.`, { i, index1, index2,
        why: `"${word1}" does not match word1, but "${word2}" matches word2, so the latest index of word2 becomes ${i}.`,
        compare: { left: { label: 'words[i]', value: words[i] }, right: { label: 'word2', value: word2 }, op: '=', verdict: 'Equal, so this is word2.' } })
    }
    if (index1 >= 0 && index2 >= 0) {
      const distance = Math.abs(index1 - index2)
      const previousBest = best === null ? Infinity : best
      best = best === null ? distance : Math.min(best, distance)
      snap('measure', 7, `Gap |${index1} − ${index2}| = ${distance}. Best so far: ${best}.`, { i, index1, index2, distance, best,
        why: `Both words have appeared, so the gap between their latest indexes is |${index1} − ${index2}| = ${distance}. We keep the smaller of this gap and the best so far.`,
        compare: { left: { label: 'Gap', value: distance }, right: { label: 'Best before', value: previousBest }, op: distance < previousBest ? '<' : '>=',
          verdict: distance < previousBest ? 'Smaller, so it becomes the new best.' : 'Not smaller, so the best stays.' } })
    }
  }

  snap('done', 8, `Done. The shortest distance is ${best}.`, { i: words.length, index1, index2, best,
    why: `The loop stops here because every word from index 0 to ${words.length - 1} has been read. The shortest distance is ${best}.` })
  return { input: { words, word1, word2 }, result: best, frames }
}

export const code = [
  'FUNCTION shortestDistance(words, word1, word2)',
  '  index1 ← −1; index2 ← −1',
  '  best ← infinity',
  '  FOR i FROM 0 TO length(words) − 1',
  '    IF words[i] = word1 THEN index1 ← i',
  '    ELSE IF words[i] = word2 THEN index2 ← i',
  '    IF index1 ≥ 0 AND index2 ≥ 0 THEN best ← min(best, |index1 − index2|)',
  '  RETURN best',
]

export const python = `def shortest_word_distance(words, word1, word2):
    index1 = index2 = -1
    best = float('inf')
    for i, word in enumerate(words):
        if word == word1:
            index1 = i
        elif word == word2:
            index2 = i
        if index1 >= 0 and index2 >= 0:
            best = min(best, abs(index1 - index2))
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9, 8: 11 }
