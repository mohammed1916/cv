// Start every word with a one-letter prefix. While two words share an abbreviation,
// lengthen the prefix of every word in that clashing group, then recompute.
// An abbreviation is used only when it is shorter than the word; otherwise the word stays whole.

export const phases = [
  { id: 'init', label: 'Start', description: 'Give every word a prefix length of 1.' },
  { id: 'abbreviate', label: 'Abbreviate', description: 'Build each word\'s abbreviation from its current prefix length, or keep the word when the abbreviation is not shorter.' },
  { id: 'group', label: 'Find clashes', description: 'Group words that have the same abbreviation. Any group with two or more words is a clash.' },
  { id: 'extend', label: 'Lengthen prefixes', description: 'Every word in a clash gets one more prefix letter before the next round.' },
  { id: 'done', label: 'Complete', description: 'No clashes remain, so the abbreviations are unique. Return them in the original order.' },
]

// The words must be distinct lowercase strings. Numeric bounds are not verified locally,
// so no official count or length limit is enforced. The word-count cap of 8 is a visual limit.
export const VISUAL_LIMIT = 8

export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of distinct lowercase words, for example ["like","god"].')
  }
  if (!Array.isArray(words) || words.length === 0) throw new Error('words must be a non-empty array.')
  if (!words.every(word => typeof word === 'string' && /^[a-z]+$/.test(word))) throw new Error('Every word must be a non-empty string of lowercase letters.')
  if (new Set(words).size !== words.length) throw new Error('The words must be distinct.')
  if (words.length > VISUAL_LIMIT) throw new Error(`Visual limit: use at most ${VISUAL_LIMIT} words so each round stays readable.`)
  return words
}

// Keep k leading letters, the count of omitted middle letters, and the last letter.
// Return the word itself when the abbreviation would not be shorter.
export function abbreviate(word, k) {
  const middle = word.length - k - 1
  const short = `${word.slice(0, k)}${middle}${word.at(-1)}`
  return middle > 0 && short.length < word.length ? short : word
}

export function buildTrace(words) {
  const frames = []
  const prefix = words.map(() => 1)
  let values = []
  let round = 0

  const push = fields => frames.push({
    round, prefix: [...prefix], values: [...values], groups: [], raised: [], ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: 'Start: every word has a prefix length of 1.',
    why: 'We do this step and repeat it, lengthening clashing prefixes, until no two words share an abbreviation. Every word starts with a one-letter prefix.' })

  for (;;) {
    round += 1
    values = words.map((word, index) => abbreviate(word, prefix[index]))
    push({ phase: 'abbreviate', activeLine: 4, message: `Round ${round}: abbreviate each word with its current prefix length.`,
      why: `Round ${round}: ${words.map((word, index) => `${word} uses prefix ${prefix[index]}`).join(', ')}. A word stays whole when its abbreviation would not be shorter.` })

    const byValue = new Map()
    values.forEach((value, index) => {
      if (!byValue.has(value)) byValue.set(value, [])
      byValue.get(value).push(index)
    })
    const clashing = [...byValue.values()].filter(group => group.length > 1)
    const compare = clashing.length
      ? { left: { label: words[clashing[0][0]], value: values[clashing[0][0]] }, right: { label: words[clashing[0][1]], value: values[clashing[0][1]] }, op: '=', verdict: 'Same abbreviation, so these words clash.' }
      : undefined
    push({
      phase: 'group', activeLine: 5, groups: clashing, compare,
      message: clashing.length
        ? `Clash: ${clashing.map(group => group.map(index => words[index]).join(' and ')).join('; ')} share an abbreviation.`
        : 'No two words share an abbreviation.',
      why: clashing.length
        ? 'Words with the same abbreviation cannot be told apart, so every word in a clash needs a longer prefix in the next round.'
        : 'The loop stops here because no two words share an abbreviation. Every abbreviation is unique, so the search ends.',
    })
    if (clashing.length === 0) break

    const raised = clashing.flat().sort((a, b) => a - b)
    raised.forEach(index => { prefix[index] += 1 })
    push({ phase: 'extend', activeLine: 7, groups: clashing, raised, message: `Lengthen the prefix of ${raised.map(index => words[index]).join(', ')} by one letter.`,
      why: `Only the words in a clash, ${raised.map(index => words[index]).join(', ')}, get one more prefix letter. Words outside a clash keep their current prefix.` })
  }

  push({ phase: 'done', activeLine: 9, message: 'Done. Every abbreviation is unique.',
    why: 'The loop stops here: no clashes remain, so every abbreviation is unique and they are returned in the original order.' })
  return { input: words, result: [...values], frames }
}

export const code = [
  'FUNCTION wordsAbbreviation(words)',
  '  prefix[i] ← 1 for every index i',
  '  REPEAT',
  '    value[i] ← abbreviate(words[i], prefix[i]) for every i',
  '    group the indices that share a value',
  '    FOR EACH group WITH two or more indices',
  '      increase prefix[i] for each index i in the group',
  '  UNTIL no group has two or more indices',
  '  RETURN value',
]

export const python = `def word_abbreviation(words):
    def abbreviate(word, k):
        middle = len(word) - k - 1
        short = f"{word[:k]}{middle}{word[-1]}"
        return short if middle > 0 and len(short) < len(word) else word
    prefix = [1] * len(words)
    while True:
        values = [abbreviate(w, k) for w, k in zip(words, prefix)]
        groups = {}
        for i, value in enumerate(values):
            groups.setdefault(value, []).append(i)
        clashing = [g for g in groups.values() if len(g) > 1]
        if not clashing:
            return values
        for group in clashing:
            for i in group:
                prefix[i] += 1`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 6, 3: 7, 4: 8, 5: 10, 6: 12, 7: 17, 8: 13, 9: 14 }
