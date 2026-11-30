// Bijection check: each pattern letter pairs with one word, and each word pairs with one letter.
export const phases = [
  { id: 'init', label: 'Split', description: 'Split the sentence into words and start with empty maps.' },
  { id: 'length', label: 'Count check', description: 'The pattern needs exactly one word per letter.' },
  { id: 'pair', label: 'Next pair', description: 'Look at the next letter and the next word together.' },
  { id: 'conflict', label: 'Conflict', description: 'The letter or the word already has a different partner.' },
  { id: 'bind', label: 'Bind', description: 'Record the pair in both directions.' },
  { id: 'done', label: 'Complete', description: 'Return whether every pair was consistent.' },
]

// Official constraints (checked against the local statement): 1 <= pattern.length <= 300, lowercase letters;
// 1 <= s.length <= 3000, lowercase letters and single spaces, no leading or trailing space.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  const space = trimmed.indexOf(' ')
  if (space <= 0) throw new Error('Enter the pattern, a space, then the words separated by single spaces.')
  const pattern = trimmed.slice(0, space)
  const sentence = trimmed.slice(space + 1)
  if (!/^[a-z]+$/.test(pattern)) throw new Error('The pattern must use only lowercase letters.')
  if (pattern.length > 300) throw new Error('The pattern may have at most 300 letters.')
  if (!/^[a-z]+( [a-z]+)*$/.test(sentence)) throw new Error('Words must use lowercase letters and be separated by single spaces.')
  if (sentence.length > 3000) throw new Error('The sentence may have at most 3000 characters.')
  return { pattern, words: sentence.split(' '), sentence }
}

export function buildTrace({ pattern, words, sentence }) {
  const frames = []
  const forward = new Map()
  const reverse = new Map()
  const push = fields => frames.push({
    pattern, words: [...words],
    forward: Object.fromEntries(forward), reverse: Object.fromEntries(reverse),
    index: null, letter: null, word: null, result: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every letter has been checked against its word, or a conflict stops us. First the sentence is split into ${words.length} word(s), and both maps start empty.`, message: `Split the sentence into ${words.length} word(s).` })
  if (pattern.length !== words.length) {
    push({ phase: 'done', activeLine: 3, result: false,
      why: `The loop stops here before it starts, because the counts differ. Pattern has ${pattern.length} letter(s) and the sentence has ${words.length} word(s), so one letter cannot get exactly one word.`,
      compare: { left: { label: 'Pattern letters', value: pattern.length }, right: { label: 'Words', value: words.length }, op: '≠', verdict: 'Different counts, so the answer is false.' },
      message: `The pattern has ${pattern.length} letter(s) but there are ${words.length} word(s), so no one-to-one pairing exists.` })
    return { input: { pattern, words, sentence }, result: false, frames }
  }
  push({ phase: 'length', activeLine: 3, why: `The counts match: ${pattern.length} letter(s) and ${words.length} word(s). Each letter can own one word, so the pairing check can start.`,
    compare: { left: { label: 'Pattern letters', value: pattern.length }, right: { label: 'Words', value: words.length }, op: '=', verdict: 'Equal counts, so keep going.' },
    message: `Both lengths are ${pattern.length}, so each letter can take one word.` })

  for (let index = 0; index < pattern.length; index += 1) {
    const letter = pattern[index]
    const word = words[index]
    push({ phase: 'pair', index, letter, word, activeLine: 6, why: `Step ${index + 1} reads letter "${letter}" with word "${word}" at the same position. The pairing must hold for this pair before the next one is checked.`, message: `Pair ${index + 1}: letter ${letter} with word “${word}”.` })
    if (forward.has(letter) && forward.get(letter) !== word) {
      push({ phase: 'conflict', index, letter, word, activeLine: 7, result: false,
        why: `"${letter}" already has a partner, "${forward.get(letter)}". The new word is "${word}", so the letter would need two words. We stop here.`,
        compare: { left: { label: `${letter} already maps to`, value: forward.get(letter) }, right: { label: 'New word', value: word }, op: '≠', verdict: 'Different, so the pairing breaks.' },
        message: `${letter} already means “${forward.get(letter)}”, not “${word}”.` })
      push({ phase: 'done', index, letter, word, activeLine: 7, result: false,
        why: `The loop stops here because the letter "${letter}" conflicts with its earlier word. One letter cannot map to two words, so the answer is false.`,
        message: 'Conflict found: the answer is false.' })
      return { input: { pattern, words, sentence }, result: false, frames }
    }
    if (reverse.has(word) && reverse.get(word) !== letter) {
      push({ phase: 'conflict', index, letter, word, activeLine: 8, result: false,
        why: `The word "${word}" already belongs to "${reverse.get(word)}". The new letter is "${letter}", so the word would need two letters. We stop here.`,
        compare: { left: { label: `${word} already belongs to`, value: reverse.get(word) }, right: { label: 'New letter', value: letter }, op: '≠', verdict: 'Different, so the pairing breaks.' },
        message: `“${word}” already belongs to ${reverse.get(word)}, not ${letter}.` })
      push({ phase: 'done', index, letter, word, activeLine: 8, result: false,
        why: `The loop stops here because the word "${word}" conflicts with its earlier letter. One word cannot map to two letters, so the answer is false.`,
        message: 'Conflict found: the answer is false.' })
      return { input: { pattern, words, sentence }, result: false, frames }
    }
    forward.set(letter, word)
    reverse.set(word, letter)
    push({ phase: 'bind', index, letter, word, activeLine: 9, why: `Neither map disagrees, so "${letter}" and "${word}" are recorded in both directions. Later positions must respect this pair.`, message: `Bind ${letter} ↔ “${word}”.` })
  }

  push({ phase: 'done', activeLine: 10, result: true, why: `The loop stops here because all ${pattern.length} positions have been checked and none conflicted. Every letter and word has exactly one partner, so the answer is true.`, message: 'Every letter and word has exactly one partner.' })
  return { input: { pattern, words, sentence }, result: true, frames }
}

export const code = [
  'FUNCTION wordPattern(pattern, s)',
  '  words ← split s on single spaces',
  '  IF length(pattern) ≠ length(words) THEN RETURN false',
  '  forward ← empty map; reverse ← empty map',
  '  FOR i ← 0 TO length(pattern) − 1',
  '    c ← pattern[i]; w ← words[i]',
  '    IF forward has c AND forward[c] ≠ w THEN RETURN false',
  '    IF reverse has w AND reverse[w] ≠ c THEN RETURN false',
  '    forward[c] ← w; reverse[w] ← c',
  '  RETURN true',
]

export const python = `def word_pattern(pattern, s):
    words = s.split()
    if len(pattern) != len(words):
        return False
    forward, reverse = {}, {}
    for c, w in zip(pattern, words):
        if forward.get(c, w) != w:
            return False
        if reverse.get(w, c) != c:
            return False
        forward[c] = w
        reverse[w] = c
    return True`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 6, 7: 7, 8: 9, 9: 11, 10: 13 }
