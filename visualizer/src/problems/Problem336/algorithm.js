// Palindrome pairs: for each word, split it at every point. If one side is a palindrome, the other side
// reversed must be another word; that word pairs with this one in the order that makes a palindrome.

// Visual limits (not solver limits): every frame stores all pairs found so far, so the workspace accepts
// at most this many words, each at most VISUAL_WORD_LENGTH letters. The official bounds were not verified
// against a local source, so they are not enforced here.
export const VISUAL_WORDS = 8
export const VISUAL_WORD_LENGTH = 8

export const phases = [
  { id: 'init', label: 'Start', description: 'Build a lookup from each word to its index and start an empty result.' },
  { id: 'word', label: 'Next word', description: 'Take the next word and try every split point.' },
  { id: 'split', label: 'Split', description: 'Cut the word into a prefix and a suffix, and test which side is a palindrome.' },
  { id: 'check-prefix', label: 'Prefix palindrome', description: 'The prefix is a palindrome, so look for the reverse of the suffix as another word.' },
  { id: 'check-suffix', label: 'Suffix palindrome', description: 'The suffix is a palindrome, so look for the reverse of the prefix as another word.' },
  { id: 'done', label: 'Complete', description: 'Every ordered pair of distinct words that forms a palindrome has been recorded.' },
]

const isPal = s => s === [...s].reverse().join('')
const reverse = s => [...s].reverse().join('')
const show = s => (s === '' ? 'ε' : s)

// Accepts a JSON array of distinct lowercase words. The empty string is allowed.
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch (error) {
    throw new Error(`Input must be a JSON array of strings: ${error.message}`)
  }
  if (!Array.isArray(value) || !value.every(w => typeof w === 'string')) throw new Error('Input must be a JSON array of strings.')
  if (value.length === 0) throw new Error('Provide at least one word.')
  if (new Set(value).size !== value.length) throw new Error('Words must be distinct.')
  if (!value.every(w => /^[a-z]*$/.test(w))) throw new Error('Words must use lowercase letters a–z only.')
  if (value.length > VISUAL_WORDS) throw new Error(`Visual limit: at most ${VISUAL_WORDS} words in this view.`)
  if (value.some(w => w.length > VISUAL_WORD_LENGTH)) throw new Error(`Visual limit: each word has at most ${VISUAL_WORD_LENGTH} letters in this view.`)
  return value
}

// Solver logic, not limited by the visual range.
export function palindromePairs(words) {
  const lookup = new Map(words.map((w, i) => [w, i]))
  const result = []
  words.forEach((word, i) => {
    for (let k = 0; k <= word.length; k++) {
      const prefix = word.slice(0, k)
      const suffix = word.slice(k)
      if (isPal(prefix)) {
        const back = reverse(suffix)
        if (back !== word && lookup.has(back)) result.push([lookup.get(back), i])
      }
      if (k !== word.length && isPal(suffix)) {
        const back = reverse(prefix)
        if (back !== word && lookup.has(back)) result.push([i, lookup.get(back)])
      }
    }
  })
  return result
}

export function buildTrace(words) {
  const lookup = new Map(words.map((w, i) => [w, i]))
  const pairs = []
  const snapshot = () => pairs.map(([a, b]) => [a, b])
  const frames = []
  const push = fields => frames.push({ words, pairs: snapshot(), ...fields })

  push({ phase: 'init', i: -1, word: null, k: null, prefix: null, suffix: null, activeLine: 2,
    why: 'Turning the words into a lookup table lets each later check ask whether a reversed piece exists in one step, instead of rescanning the list.', message: `Build a lookup from word to index for ${words.length} word(s).` })
  push({ phase: 'init', i: -1, word: null, k: null, prefix: null, suffix: null, activeLine: 3,
    why: 'The result starts empty. A pair is added only when one side of a cut is a palindrome and its reverse is in the lookup.', message: 'Start with an empty result list.' })

  words.forEach((word, i) => {
    push({ phase: 'word', i, word, k: null, prefix: null, suffix: null, activeLine: 4,
      why: `Word #${i} is "${show(word)}" with ${word.length + 1} cut points. Every cut is tried, because any of them might be the palindrome side.`, message: `Examine word #${i} = "${show(word)}". Try every split point.` })
    for (let k = 0; k <= word.length; k++) {
      const prefix = word.slice(0, k)
      const suffix = word.slice(k)
      const prefixIsPal = isPal(prefix)
      const suffixIsPal = isPal(suffix)
      push({ phase: 'split', i, word, k, prefix, suffix, prefixIsPal, suffixIsPal, activeLine: 6,
        why: `The cut at ${k} gives prefix "${show(prefix)}" and suffix "${show(suffix)}". A pair needs one side to be a palindrome, so that is checked first.`, compare: { left: { label: 'Prefix reversed', value: show(reverse(prefix)) }, right: { label: 'Prefix', value: show(prefix) }, op: prefixIsPal ? '=' : '≠', verdict: prefixIsPal ? 'Equal, so the prefix is a palindrome.' : 'Different, so the prefix is not a palindrome.' }, message: `Split "${show(word)}" at ${k}: prefix "${show(prefix)}" | suffix "${show(suffix)}".` })

      if (prefixIsPal) {
        const back = reverse(suffix)
        const found = back !== word && lookup.has(back)
        const newPair = found ? [lookup.get(back), i] : null
        if (newPair) pairs.push(newPair)
        push({ phase: 'check-prefix', i, word, k, prefix, suffix, prefixIsPal, suffixIsPal, matchCase: 'prefix', back, found,
          newPair, activeLine: 9,
          why: `The prefix "${show(prefix)}" is a palindrome, so its partner must be the reverse of the suffix, "${show(back)}". Looking it up shows whether that word exists.`, message: `Prefix "${show(prefix)}" is a palindrome, so look for reverse(suffix) = "${show(back)}". ${found ? `Found at index ${lookup.get(back)}: pair (${lookup.get(back)}, ${i}).` : 'Not present.'}` })
      }
      if (k !== word.length && suffixIsPal) {
        const back = reverse(prefix)
        const found = back !== word && lookup.has(back)
        const newPair = found ? [i, lookup.get(back)] : null
        if (newPair) pairs.push(newPair)
        push({ phase: 'check-suffix', i, word, k, prefix, suffix, prefixIsPal, suffixIsPal, matchCase: 'suffix', back, found,
          newPair, activeLine: 12,
          why: `The suffix "${show(suffix)}" is a palindrome, so its partner must be the reverse of the prefix, "${show(back)}". Looking it up shows whether that word exists.`, compare: { left: { label: 'Suffix reversed', value: show(reverse(suffix)) }, right: { label: 'Suffix', value: show(suffix) }, op: '=', verdict: 'Equal, so the suffix is a palindrome.' }, message: `Suffix "${show(suffix)}" is a palindrome, so look for reverse(prefix) = "${show(back)}". ${found ? `Found at index ${lookup.get(back)}: pair (${i}, ${lookup.get(back)}).` : 'Not present.'}` })
      }
    }
  })
  push({ phase: 'done', i: -1, word: null, k: null, prefix: null, suffix: null, activeLine: 13,
    why: `The loop stops here because every word has been tried at every cut. The ${pairs.length} pair(s) found are the answer.`, message: `Done. ${pairs.length} pair(s): ${pairs.map(([a, b]) => `(${a}, ${b})`).join(', ') || 'none'}.` })
  return { input: words, result: snapshot(), frames }
}

export const code = [
  'FUNCTION palindromePairs(words)',
  '  lookup ← map each word to its index',
  '  result ← empty list',
  '  FOR EACH i, word IN words',
  '    FOR k FROM 0 TO length(word)',
  '      prefix ← word[0..k), suffix ← word[k..]',
  '      IF prefix is a palindrome THEN',
  '        back ← reverse(suffix)',
  '        IF back ≠ word AND back is in lookup THEN ADD [lookup[back], i]',
  '      IF k ≠ length(word) AND suffix is a palindrome THEN',
  '        back ← reverse(prefix)',
  '        IF back ≠ word AND back is in lookup THEN ADD [i, lookup[back]]',
  '  RETURN result',
]

export const python = `def palindrome_pairs(words):
    lookup = {w: i for i, w in enumerate(words)}
    result = []
    for i, word in enumerate(words):
        for k in range(len(word) + 1):
            prefix, suffix = word[:k], word[k:]
            if prefix == prefix[::-1]:
                back = suffix[::-1]
                if back != word and back in lookup:
                    result.append([lookup[back], i])
            if k != len(word) and suffix == suffix[::-1]:
                back = prefix[::-1]
                if back != word and back in lookup:
                    result.append([i, lookup[back]])
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 11, 11: 12, 12: 13, 13: 15 }
