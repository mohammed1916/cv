// Word-break over each word, using the other listed words as pieces. A piece may be reused,
// and the whole word may not be its own piece, so a concatenated word has at least two pieces.

export const phases = [
  { id: 'setup', label: 'Word set', description: 'Put every word in a set so each piece can be checked in constant time.' },
  { id: 'pick', label: 'Pick word', description: 'Take the next word and ask whether it splits into two or more listed words.' },
  { id: 'dp-init', label: 'Start table', description: 'dp[0] is true because the empty prefix is built; the other prefixes are not known yet.' },
  { id: 'try', label: 'Try piece', description: 'A built prefix plus the piece word[start..end) is checked against the word set.' },
  { id: 'mark', label: 'Prefix built', description: 'dp[end] becomes true: word[0..end) can be built from listed pieces.' },
  { id: 'verdict', label: 'Verdict', description: 'The word is concatenated when the full prefix dp[length] is true.' },
  { id: 'done', label: 'Complete', description: 'Return every word that passed the check, in input order.' },
]

// Visual limits only: the solver itself is not capped at these sizes.
export const VISUAL_MAX_WORDS = 10
export const VISUAL_MAX_LENGTH = 16

export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of words, for example ["cat","cats","dog"].')
  }
  if (!Array.isArray(words) || words.length === 0) throw new Error('Enter a non-empty JSON array of words.')
  if (words.length > VISUAL_MAX_WORDS) throw new Error(`Visual limit: at most ${VISUAL_MAX_WORDS} words are drawn.`)
  words.forEach(word => {
    if (typeof word !== 'string' || word.length === 0) throw new Error('Every word must be a non-empty string.')
    if (!/^[a-z]+$/.test(word)) throw new Error(`"${word}" must use lowercase English letters only.`)
    if (word.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: words up to ${VISUAL_MAX_LENGTH} letters are drawn.`)
  })
  if (new Set(words).size !== words.length) throw new Error('Words must be unique.')
  return words
}

export function buildTrace(words) {
  const frames = []
  const wordSet = new Set(words)
  const found = []
  const push = fields => frames.push({ word: null, index: null, start: null, end: null, piece: null, dp: [], found: [...found], verdict: null, activeLine: 2, ...fields })

  push({ phase: 'setup', compare: null,
    why: `We check each word and repeat that until all ${words.length} words are checked. The idea: a word is concatenated when some split of it uses two or more other listed words.`,
    message: `Put ${words.length} words in a set.` })
  words.forEach((word, index) => {
    push({ phase: 'pick', word, index, activeLine: 4, compare: null,
      why: `Word ${index + 1} is "${word}". Its pieces must come from the other listed words, so we build a table for it next.`,
      message: `Check "${word}" (word ${index + 1} of ${words.length}).` })
    const n = word.length
    const dp = Array(n + 1).fill(false)
    dp[0] = true
    push({ phase: 'dp-init', word, index, dp: [...dp], activeLine: 8, compare: null,
      why: `The empty prefix counts as built, so dp[0] is true. Every other entry for "${word}" starts false until a listed piece reaches it.`,
      message: `dp[0] = true for the empty prefix of "${word}".` })
    for (let end = 1; end <= n; end++) {
      for (let start = 0; start < end; start++) {
        if (!dp[start]) continue
        const piece = word.slice(start, end)
        const whole = start === 0 && end === n
        const listed = wordSet.has(piece) && !whole
        push({ phase: 'try', word, index, start, end, piece, dp: [...dp], activeLine: 11,
          why: whole
            ? `The piece "${piece}" spans the entire word. It is excluded, so a word is never counted as a piece of itself.`
            : `dp[${start}] is true, so the prefix up to ${start} is built. We test whether "${piece}" is a listed word to extend it to ${end}.`,
          compare: null,
          message: whole
            ? `"${piece}" is the whole word, so it cannot be its own piece.`
            : listed ? `"${piece}" is listed, so dp[${end}] can be true.` : `"${piece}" is not listed.` })
        if (listed) {
          dp[end] = true
          push({ phase: 'mark', word, index, start, end, piece, dp: [...dp], activeLine: 11, compare: null,
            why: `"${piece}" is listed and dp[${start}] is true, so dp[${end}] becomes true: the prefix "${word.slice(0, end)}" can be built.`,
            message: `dp[${end}] = true.` })
        }
      }
    }
    const ok = dp[n]
    if (ok) found.push(word)
    push({ phase: 'verdict', word, index, dp: [...dp], verdict: ok, activeLine: 12,
      why: ok
        ? `The loop over the prefixes stops at ${n} because the whole word is reached. dp[${n}] is true, so "${word}" is made of listed pieces and is kept.`
        : `The loop over the prefixes stops at ${n}, and dp[${n}] is still false. No split of "${word}" uses listed pieces, so it is dropped.`,
      compare: { left: { label: 'dp[length]', value: ok ? 'true' : 'false' }, right: { label: 'Required', value: 'true' }, op: ok ? '=' : '≠', verdict: ok ? 'Matches, so the word is kept.' : 'Does not match, so the word is dropped.' },
      message: ok ? `dp[${n}] is true: "${word}" is concatenated.` : `dp[${n}] is false: "${word}" is not concatenated.` })
  })
  push({ phase: 'done', word: null, index: words.length, dp: [], verdict: null, activeLine: 6, compare: null,
    why: `The loop stops here because every word from 1 to ${words.length} has been checked. ${found.length} word${found.length === 1 ? ' is' : 's are'} concatenated, and the result is returned.`,
    message: `Done. ${found.length} concatenated word${found.length === 1 ? '' : 's'}.` })
  return { input: words, result: [...found], frames }
}

export const code = [
  'FUNCTION findAllConcatenatedWords(words)',
  '  wordSet ← set of words',
  '  result ← empty list',
  '  FOR EACH word IN words',
  '    IF canBuild(word) THEN APPEND word TO result',
  '  RETURN result',
  'FUNCTION canBuild(word): pieces come from wordSet, never the whole word',
  '  dp[0] ← true; every other dp entry ← false',
  '  FOR end FROM 1 TO length(word)',
  '    FOR start FROM 0 TO end - 1',
  '      IF dp[start] AND word[start..end) IN wordSet AND it is not the whole word THEN dp[end] ← true',
  '  RETURN dp[length(word)]',
]

export const python = `def find_all_concatenated_words(words):
    word_set = set(words)
    result = []
    for word in words:
        if can_build(word, word_set):
            result.append(word)
    return result

def can_build(word, word_set):
    n = len(word)
    dp = [False] * (n + 1)
    dp[0] = True
    for end in range(1, n + 1):
        for start in range(end):
            if dp[start] and word[start:end] in word_set and not (start == 0 and end == n):
                dp[end] = True
    return dp[n]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 9, 8: 12, 9: 13, 10: 14, 11: 15, 12: 17 }
