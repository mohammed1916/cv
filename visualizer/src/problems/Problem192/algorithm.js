// Word Frequency (shell problem): count each word in a text file and print "word count" lines, highest count first.
// This is a shell task. The trace models the pipeline in JavaScript and Python; it does not run bash.
// Official text is not in the local archive (no raw file), so the tie-break and output format are unverified.
// Visual limit: the trace shows up to 64 words, and words must be printable ASCII without spaces.

export const VISUAL_MAX_WORDS = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the whole text. No words are counted yet.' },
  { id: 'split', label: 'Split into words', description: 'Break the text at whitespace, dropping empty pieces.' },
  { id: 'sort', label: 'Sort words', description: 'Sort the words so that equal words sit next to each other.' },
  { id: 'count', label: 'Count runs', description: 'Walk the sorted list. A repeat adds one to the last pair; a new word starts a pair.' },
  { id: 'rank', label: 'Rank by count', description: 'Order pairs by count, highest first. Ties are broken alphabetically (our choice).' },
  { id: 'print', label: 'Print lines', description: 'Print each pair as "word count".' },
  { id: 'done', label: 'Complete', description: 'The printed lines are the answer.' },
]

export const code = [
  'FUNCTION wordFrequency(text)',
  '  words ← split text at whitespace, dropping empty pieces',
  '  sort words alphabetically',
  '  pairs ← empty list',
  '  FOR EACH word IN words',
  '    IF last pair holds word THEN add 1 to its count ELSE APPEND [word, 1] TO pairs',
  '  sort pairs by count descending, then word ascending',
  '  FOR EACH [word, count] IN pairs',
  '    OUTPUT "word count"',
  '  RETURN the output lines',
]

export const python = `def word_frequency(text):
    words = sorted(text.split())
    pairs = []
    for word in words:
        if pairs and pairs[-1][0] == word:
            pairs[-1][1] += 1
        else:
            pairs.append([word, 1])
    pairs.sort(key=lambda pair: (-pair[1], pair[0]))
    return [f"{word} {count}" for word, count in pairs]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4, 6: 5, 7: 9, 8: 10, 9: 10, 10: 10 }

export function parseInput(text) {
  const source = String(text ?? '')
  const words = source.split(/\s+/).filter(Boolean)
  if (words.length > VISUAL_MAX_WORDS) throw new Error(`This teaching trace shows up to ${VISUAL_MAX_WORDS} words (visual limit).`)
  if (!words.every(word => /^[\x21-\x7e]+$/.test(word))) {
    throw new Error('Words must be printable ASCII without spaces, so JavaScript and Python sort them the same way.')
  }
  return source
}

export function buildTrace(text) {
  const words = text.split(/\s+/).filter(Boolean)
  const frames = []
  const snap = fields => frames.push({ tokens: null, sorted: null, pairs: null, output: null, word: null, index: -1, result: null, why: null, compare: null, ...fields })
  const copyPairs = list => list.map(pair => ({ ...pair }))

  snap({ phase: 'init', activeLine: 1, message: `The text has ${words.length} word(s).`,
    why: `We split, sort, count and rank the words, and repeat the counting step until every word in the sorted list has been seen. The text has ${words.length} word(s) and no pairs yet.` })
  words.forEach((word, j) => {
    snap({ phase: 'split', activeLine: 2, tokens: words.slice(0, j + 1), word, index: j, message: `Word ${j + 1}: "${word}".`,
      why: `Word ${j + 1} of ${words.length} is "${word}". Splitting at whitespace gives one word per piece, and extra spaces never create an empty word.` })
  })

  const sorted = [...words].sort()
  snap({ phase: 'sort', activeLine: 3, tokens: words.slice(), sorted: sorted.slice(), message: 'Sort the words alphabetically.',
    why: 'Sorting puts equal words side by side, so each word can be counted in one pass instead of searching the whole list again.' })

  const pairs = []
  snap({ phase: 'count', activeLine: 4, pairs: [], sorted: sorted.slice(), message: 'Start with no pairs.',
    why: 'No pairs exist yet. The first sorted word will open the first pair.' })
  sorted.forEach((word, j) => {
    const last = pairs[pairs.length - 1]
    const repeat = Boolean(last && last.word === word)
    const compare = {
      left: { label: 'Last pair word', value: last ? last.word : '(no pair yet)' },
      right: { label: 'Current word', value: word },
      op: repeat ? '==' : '!=',
      verdict: repeat ? `Same word, so the count of "${word}" rises by one.` : `Different word, so a new pair starts for "${word}".`,
    }
    if (repeat) last.count += 1
    else pairs.push({ word, count: 1 })
    snap({
      phase: 'count', activeLine: 6, index: j, word, sorted: sorted.slice(), pairs: copyPairs(pairs),
      message: repeat ? `"${word}" repeats: count ${pairs[pairs.length - 1].count}.` : `New word "${word}": start a pair with count 1.`,
      compare,
      why: repeat
        ? `"${word}" matches the last pair, so this is the same run. Adding one keeps the count at ${pairs[pairs.length - 1].count}.`
        : `"${word}" differs from the last pair, so the previous run has ended. A new pair with count 1 records the start of this run.`,
    })
  })

  const ranked = copyPairs(pairs).sort((a, b) => b.count - a.count || (a.word < b.word ? -1 : a.word > b.word ? 1 : 0))
  snap({ phase: 'rank', activeLine: 7, pairs: copyPairs(ranked), message: 'Order by count, highest first, ties alphabetically.',
    why: `The pairs are in alphabetical order, but the output needs the highest count first. Ties go alphabetically, so the order is the same on every run. There are ${ranked.length} distinct word(s).` })

  const output = []
  ranked.forEach((pair, j) => {
    output.push(`${pair.word} ${pair.count}`)
    snap({ phase: 'print', activeLine: 9, index: j, pairs: copyPairs(ranked), output: output.slice(), message: `Print "${pair.word} ${pair.count}".`,
      why: `Line ${j + 1} of ${ranked.length} is "${pair.word} ${pair.count}". The pairs are already ranked, so the lines come out highest count first.` })
  })
  snap({ phase: 'done', activeLine: 10, pairs: copyPairs(ranked), output: output.slice(), result: output.slice(), message: `Done. ${output.length} line(s).`,
    why: `The loop stops here because every pair has been printed. The output holds ${output.length} line(s) in rank order.` })
  return { input: text, result: output, frames }
}
