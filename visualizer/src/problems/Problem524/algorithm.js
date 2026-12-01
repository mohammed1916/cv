// Longest Word in Dictionary through Deleting Letters: the longest dictionary word that is a
// subsequence of s (letters may be deleted, order kept). Ties go to the lexicographically smallest word.
// Official constraints (verified locally): 1 <= s.length <= 1000, 1 <= dictionary.length <= 1000,
// 1 <= dictionary[i].length <= 1000, lowercase English letters.
// Visual limit (teaching frames only): at most 40 letters in s and 12 dictionary words.

const VISUAL_LIMIT_S = 40
const VISUAL_LIMIT_WORDS = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Read s and the dictionary.' },
  { id: 'sort', label: 'Sort', description: 'Order words longest first, with alphabetical ties, so the first match is the answer.' },
  { id: 'candidate', label: 'Candidate', description: 'Take the next word from the sorted list.' },
  { id: 'match', label: 'Match letter', description: 'Walk through s and match the next letter of the word in order.' },
  { id: 'skip', label: 'Not a subsequence', description: 'The word could not be matched completely, so try the next word.' },
  { id: 'found', label: 'Found', description: 'Every letter of the word matched in order, so this is the longest valid word.' },
  { id: 'none', label: 'None', description: 'No word is a subsequence of s, so the answer is the empty string.' },
]

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter an object such as {"s":"abpcplea","dictionary":["ale","apple"]}.')
  }
  if (!parsed || typeof parsed !== 'object' || typeof parsed.s !== 'string' || !Array.isArray(parsed.dictionary)) {
    throw new Error('Provide s as a string and dictionary as an array of strings.')
  }
  const { s, dictionary } = parsed
  if (s.length < 1 || s.length > 1000) throw new Error('s must have between 1 and 1000 letters.')
  if (!/^[a-z]+$/.test(s)) throw new Error('s must use only lowercase English letters.')
  if (dictionary.length < 1 || dictionary.length > 1000) throw new Error('dictionary must have between 1 and 1000 words.')
  for (const word of dictionary) {
    if (typeof word !== 'string' || word.length < 1 || word.length > 1000 || !/^[a-z]+$/.test(word)) {
      throw new Error('Each dictionary word must be 1 to 1000 lowercase letters.')
    }
  }
  if (s.length > VISUAL_LIMIT_S || dictionary.length > VISUAL_LIMIT_WORDS) {
    throw new Error(`Visual limit: at most ${VISUAL_LIMIT_S} letters in s and ${VISUAL_LIMIT_WORDS} dictionary words so the frames stay readable. The solver itself has no such limit.`)
  }
  return { s, dictionary }
}

// Returns the matching positions in s for word, stopping early when a letter cannot be matched.
function walk(word, text) {
  const events = []
  let next = 0
  for (let position = 0; position < text.length && next < word.length; position++) {
    if (text[position] === word[next]) {
      next++
      events.push({ position, matched: next })
    }
  }
  return { matched: next === word.length, events, count: next }
}

export function buildTrace({ s, dictionary }) {
  const frames = []
  const snapshot = list => [...list]
  frames.push({ phase: 'init', activeLine: 1, s, ordered: [], candidate: -1, sIndex: -1, matched: 0, word: '',
    result: null, message: `Find the longest dictionary word that is a subsequence of "${s}".`,
    why: 'We do this step and repeat it, word by word from longest to shortest, until one word can be matched inside s or the list runs out. The first match is the longest answer, so we can stop there.' })

  const ordered = [...dictionary].sort((x, y) => y.length - x.length || (x < y ? -1 : x > y ? 1 : 0))
  frames.push({ phase: 'sort', activeLine: 2, s, ordered: snapshot(ordered), candidate: -1, sIndex: -1, matched: 0, word: '',
    result: null, message: 'Sorted: longest first, then alphabetical.',
    why: `Sorting puts the longest words first, so the first word that fits is the longest one. Among equal lengths the alphabetical order picks the smallest, as the problem asks.` })

  for (let i = 0; i < ordered.length; i++) {
    const word = ordered[i]
    frames.push({ phase: 'candidate', activeLine: 3, s, ordered: snapshot(ordered), candidate: i, sIndex: -1, matched: 0, word,
      result: null, message: `Candidate "${word}".`,
      why: `"${word}" is the next longest word left. If its letters appear in s in order, no later word can be longer, so this word is the answer.` })
    const { matched, events, count } = walk(word, s)
    for (const event of events) {
      frames.push({ phase: 'match', activeLine: 4, s, ordered: snapshot(ordered), candidate: i, sIndex: event.position,
        matched: event.matched, word, result: null,
        message: `Letter '${word[event.matched - 1]}' matched at s[${event.position}] (${event.matched} of ${word.length}).`,
        why: `s[${event.position}] is '${s[event.position]}', the same letter as the next unmatched letter of "${word}". Letters are matched in order, so this one is used and the walk moves on through s.`,
        compare: { left: { label: 's letter', value: s[event.position] }, right: { label: 'Word letter', value: word[event.matched - 1] }, op: '=', verdict: 'Same letter, so it matches in order.' } })
    }
    if (matched) {
      frames.push({ phase: 'found', activeLine: 4, s, ordered: snapshot(ordered), candidate: i, sIndex: events.at(-1)?.position ?? -1,
        matched: word.length, word, result: word,
        message: `Found "${word}": every letter matched in order.`,
        why: `The loop stops here because every letter of "${word}" matched in order inside s. It is the longest word that fits, so the search returns it.`,
        compare: { left: { label: 'Matched letters', value: word.length }, right: { label: 'Word length', value: word.length }, op: '=', verdict: 'Complete match, so this is the answer.' } })
      return { input: { s, dictionary }, result: word, frames }
    }
    frames.push({ phase: 'skip', activeLine: 4, s, ordered: snapshot(ordered), candidate: i, sIndex: -1, matched: count, word,
      result: null, message: `"${word}" stops after ${count} of ${word.length} letters: not a subsequence.`,
      why: `Only ${count} of the ${word.length} letters of "${word}" matched before s ran out, so the word is not a subsequence. The loop moves on to the next candidate.`,
      compare: { left: { label: 'Matched letters', value: count }, right: { label: 'Word length', value: word.length }, op: '<', verdict: 'Incomplete, so try the next word.' } })
  }

  frames.push({ phase: 'none', activeLine: 5, s, ordered: snapshot(ordered), candidate: -1, sIndex: -1, matched: 0, word: '',
    result: '', message: 'No word matches: answer is the empty string.',
    why: 'The loop stops here because the sorted list ran out without a full match. No word is a subsequence of s, so the answer is the empty string.' })
  return { input: { s, dictionary }, result: '', frames }
}

export const code = [
  'FUNCTION findLongestWord(s, dictionary)',
  '  ordered ← dictionary sorted by length descending, then alphabetically',
  '  FOR EACH word IN ordered',
  '    IF word is a subsequence of s THEN RETURN word',
  '  RETURN ""',
]

export const python = `def find_longest_word(s, dictionary):
    def is_subsequence(word, text):
        it = iter(text)
        return all(ch in it for ch in word)
    ordered = sorted(dictionary, key=lambda w: (-len(w), w))
    for word in ordered:
        if is_subsequence(word, s):
            return word
    return ""`

// Pseudocode line -> Python line. Line 2 covers the sort key; line 4 covers the subsequence test and return.
export const pythonLineMap = { 1: 1, 2: 5, 3: 6, 4: 7, 5: 9 }
