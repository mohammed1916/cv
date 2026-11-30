// Unique word abbreviations: index the dictionary by abbreviation, then answer each query by one lookup.
// Input text: [dictionary, queries]. An abbreviation keeps the first and last letters and counts the letters between;
// words of length two or less abbreviate to themselves.
// A query is unique when no other dictionary word has the same abbreviation (the word itself does not count).
// Official constraints: not verified (no cached statement text for this problem).
// Assumed for validation: non-empty lowercase words.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty index from abbreviation to the words that share it.' },
  { id: 'index', label: 'Index word', description: 'Add one dictionary word under its abbreviation.' },
  { id: 'query', label: 'Look up query', description: 'Find the words that share the query abbreviation.' },
  { id: 'answer', label: 'Answer', description: 'Unique when the bucket is empty or holds only the query itself.' },
  { id: 'done', label: 'Complete', description: 'Every query has an answer, in query order.' },
]

export const abbreviate = word => (word.length <= 2 ? word : `${word[0]}${word.length - 2}${word.at(-1)}`)

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON: [dictionary, queries].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2 || !Array.isArray(parsed[0]) || !Array.isArray(parsed[1])) {
    throw new Error('Input must be [dictionary, queries], two arrays of words.')
  }
  const words = [...parsed[0], ...parsed[1]]
  if (!words.every(word => typeof word === 'string' && /^[a-z]+$/.test(word))) {
    throw new Error('Every word must be a non-empty string of lowercase letters.')
  }
  return { dictionary: parsed[0], queries: parsed[1] }
}

export function buildTrace({ dictionary, queries }) {
  const frames = []
  const buckets = new Map()
  const answers = []
  let word = null
  let abbr = null
  let matches = []
  const snapshot = () => [...buckets].map(([key, values]) => ({ abbr: key, words: [...values] }))
  const emit = (phase, activeLine, message, { why = '', compare = null } = {}) => frames.push({
    phase,
    activeLine,
    message,
    why,
    compare,
    word,
    abbr,
    matches: [...matches],
    buckets: snapshot(),
    answers: [...answers],
  })

  emit('init', 2, 'Start with an empty index.', { why: 'We do this step and repeat it until every query has an answer. First we file each dictionary word under its abbreviation, then each query checks only one bucket.' })
  for (const item of dictionary) {
    word = item
    abbr = abbreviate(item)
    if (!buckets.has(abbr)) buckets.set(abbr, new Set())
    buckets.get(abbr).add(item)
    emit('index', 4, `Index "${item}" under ${abbr}.`, { why: `"${item}" abbreviates to ${abbr}, so it joins that bucket. The bucket now holds ${buckets.get(abbr).size} word${buckets.get(abbr).size === 1 ? '' : 's'}.` })
  }
  word = null
  abbr = null
  emit('index', 5, dictionary.length ? `Dictionary indexed: ${buckets.size} abbreviation${buckets.size === 1 ? '' : 's'}.` : 'Empty dictionary: nothing to index.', { why: dictionary.length ? `Every dictionary word is filed, so the index has ${buckets.size} bucket${buckets.size === 1 ? '' : 's'}. Each query now needs only one of them.` : 'There are no dictionary words, so every bucket is empty and every query is unique.' })
  for (const query of queries) {
    word = query
    abbr = abbreviate(query)
    matches = [...(buckets.get(abbr) ?? [])]
    emit('query', 7, `Look up "${query}" as ${abbr}: ${matches.length ? `${matches.length} word${matches.length === 1 ? '' : 's'} share it.` : 'no word shares it.'}`, { why: `"${query}" abbreviates to ${abbr}. ${matches.length ? `Its bucket holds ${matches.map(w => `"${w}"`).join(', ')}.` : 'That bucket does not exist, so no dictionary word shares this abbreviation.'}` })
    const unique = matches.length === 0 || (matches.length === 1 && matches[0] === query)
    answers.push(unique)
    const others = matches.filter(w => w !== query).length
    emit('answer', 8, `"${query}" is ${unique ? 'unique' : 'not unique'}.`, {
      why: `Only words other than "${query}" can make it non-unique, and ${others} such word${others === 1 ? ' is' : 's are'} in its bucket.`,
      compare: { left: { label: 'Other words sharing it', value: others }, right: { label: 'Allowed', value: 0 }, op: '=', verdict: unique ? 'Zero others, so the answer is unique.' : 'Some other word shares it, so the answer is not unique.' },
    })
  }
  word = null
  abbr = null
  matches = []
  emit('done', 9, `Answered ${answers.length} quer${answers.length === 1 ? 'y' : 'ies'}.`, { why: `The loop stops here because every query has been answered. The ${answers.length} answer${answers.length === 1 ? ' is' : 's are'} returned in query order.` })
  return { input: { dictionary, queries }, result: answers, frames }
}

export const code = [
  'FUNCTION uniqueAbbreviations(dictionary, queries)',
  '  buckets ← empty map from abbreviation to set of words',
  '  FOR EACH word IN dictionary',
  '    ADD word TO buckets[abbreviate(word)]',
  '  answers ← empty list',
  '  FOR EACH query IN queries',
  '    matches ← buckets[abbreviate(query)], or an empty set',
  '    APPEND (matches is empty OR matches = {query}) TO answers',
  '  RETURN answers',
]

export const python = `from collections import defaultdict

def unique_abbreviations(dictionary, queries):
    def abbreviate(word):
        if len(word) <= 2:
            return word
        return word[0] + str(len(word) - 2) + word[-1]
    buckets = defaultdict(set)
    for word in dictionary:
        buckets[abbreviate(word)].add(word)
    answers = []
    for query in queries:
        matches = buckets.get(abbreviate(query), set())
        answers.append(not matches or matches == {query})
    return answers`

// Pseudocode line -> Python line (1-based), for every line a frame highlights.
export const pythonLineMap = { 1: 3, 2: 8, 3: 9, 4: 10, 5: 11, 6: 12, 7: 13, 8: 14, 9: 15 }
