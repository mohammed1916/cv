// Substring with concatenation of all words: every word has the same length, so a window
// of total length wlen × k is a sequence of k fixed-size slices that must match the word counts.

export const phases = [
  { id: 'init', label: 'Prepare counts', description: 'Measure the word length and total window length, and build the required word counts.' },
  { id: 'window', label: 'Start window', description: 'Start a window at index i with an empty seen table.' },
  { id: 'read', label: 'Read a word', description: 'Slice the next word-sized piece of s inside the window.' },
  { id: 'missing', label: 'Word not needed', description: 'The slice is not one of the words, so this window fails.' },
  { id: 'count', label: 'Count word', description: 'Add the slice to the seen table.' },
  { id: 'overflow', label: 'Too many copies', description: 'The slice appears more often than the words allow, so this window fails.' },
  { id: 'found', label: 'Record index', description: 'Every word was matched exactly once for this window, so record i.' },
  { id: 'done', label: 'Return', description: 'Return every recorded start index.' },
]

// Official constraints: at least one word, all words the same non-empty length, s non-empty.
// Visual limits (labelled below) keep the per-step snapshots readable; they do not change the solver.
const VISUAL_MAX_S = 60
const VISUAL_MAX_WORDS = 8

export function parseInput(text) {
  let obj = text
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { throw new Error('Use JSON such as {"s":"...","words":["..."]}.') }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('Use an object with s and words.')
  if (typeof obj.s !== 'string' || obj.s.length === 0) throw new Error('s must be a non-empty string.')
  if (!Array.isArray(obj.words) || obj.words.length === 0) throw new Error('words must be a non-empty array.')
  if (!obj.words.every(word => typeof word === 'string' && word.length > 0)) throw new Error('Every word must be a non-empty string.')
  const wlen = obj.words[0].length
  if (!obj.words.every(word => word.length === wlen)) throw new Error('All words must have the same length.')
  if (obj.s.length > VISUAL_MAX_S) throw new Error(`Visual limit: s may have at most ${VISUAL_MAX_S} characters in this view.`)
  if (obj.words.length > VISUAL_MAX_WORDS) throw new Error(`Visual limit: at most ${VISUAL_MAX_WORDS} words in this view.`)
  return { s: obj.s, words: [...obj.words] }
}

export function buildTrace(parsed) {
  const { s, words } = parsed
  const wlen = words[0].length
  const k = words.length
  const total = wlen * k
  // Null-prototype tables so that words such as "constructor" are ordinary keys.
  const need = Object.create(null)
  for (const word of words) need[word] = (need[word] ?? 0) + 1
  const result = []
  const frames = []

  const emit = (phase, activeLine, message, state = {}) => frames.push({
    phase, activeLine, message,
    why: state.why ?? '',
    compare: state.compare ?? null,
    i: state.i ?? -1,
    j: state.j ?? -1,
    window: state.window ?? null,      // [start, end] of the whole candidate window
    wordStart: state.wordStart ?? -1,  // start of the slice being read, -1 when none
    wordEnd: state.wordEnd ?? -1,
    word: state.word ?? null,
    seen: { ...(state.seen ?? {}) },
    need: { ...need },
    result: [...result],
    wlen, k, total,
  })

  emit('init', 2, `Each word has length ${wlen}; ${k} words make a window of ${total} characters.`, { why: `Every word has length ${wlen}, so each window of ${total} characters must be exactly ${k} slices of ${wlen}.` })
  emit('init', 3, `Required counts: ${Object.entries(need).map(([word, count]) => `${word}×${count}`).join(', ')}.`, { why: `Each window must use these ${k} words with these exact counts, so ${Object.keys(need).length} distinct word(s) form the target.` })
  emit('init', 4, 'Start with an empty result list.', { why: 'Matching start indices will be appended here in increasing order.' })

  for (let i = 0; i <= s.length - total; i++) {
    const window = [i, i + total - 1]
    const seen = Object.create(null)
    emit('window', 6, `Window at i = ${i}: "${s.slice(i, i + total)}". Reset the seen table.`, { i, window, seen, why: `Start ${i} covers positions ${i}..${i + total - 1}, and its seen table starts empty so no earlier window leaks in.` })
    let ok = true
    for (let j = 0; j < k; j++) {
      const start = i + j * wlen
      const word = s.slice(start, start + wlen)
      const readState = { i, j, window, wordStart: start, wordEnd: start + wlen - 1, word, seen }
      emit('read', 8, `Slice ${j + 1} of ${k}: positions ${start}..${start + wlen - 1} give "${word}".`, { ...readState, why: `Slice ${j + 1} begins ${j * wlen} characters after i = ${i}, so it covers positions ${start}..${start + wlen - 1}.` })
      if (need[word] === undefined) {
        emit('missing', 9, `"${word}" is not one of the words, so window ${i} fails.`, { ...readState, why: `"${word}" has no entry in the required counts, so no arrangement of this window can use it.` })
        ok = false
        break
      }
      seen[word] = (seen[word] ?? 0) + 1
      emit('count', 10, `Seen "${word}" ${seen[word]} of ${need[word]} time(s) needed.`, { ...readState, why: `"${word}" must not be used more often than the words require, so its seen count is compared with its need.`, compare: { left: { label: 'Seen', value: seen[word] }, right: { label: 'Needed', value: need[word] }, op: '<=', verdict: 'Within the allowance, so the window keeps going.' } })
      if (seen[word] > need[word]) {
        emit('overflow', 11, `"${word}" appears ${seen[word]} times, but the words allow ${need[word]}. Window ${i} fails.`, { ...readState, why: `"${word}" would be used ${seen[word]} times, which is more than the ${need[word]} allowed, so window ${i} cannot match.`, compare: { left: { label: 'Seen', value: seen[word] }, right: { label: 'Needed', value: need[word] }, op: '>', verdict: 'Too many copies, so this window fails.' } })
        ok = false
        break
      }
    }
    if (ok) {
      result.push(i)
      emit('found', 12, `All ${k} words fit exactly once: record index ${i}.`, { i, window, seen, why: `All ${k} slices stayed within their counts, so start ${i} is an answer.` })
    }
  }
  emit('done', 13, `Return [${result.join(', ')}].`, { why: `All starts from 0 to ${s.length - total} have been checked, so the ${result.length} recorded index(es) are the answer.` })
  return { input: parsed, result: [...result], frames }
}

export const code = [
  'findSubstring(s, words):',
  '  wlen ← length of each word, k ← number of words, total ← wlen × k',
  '  need ← count of each word in words',
  '  result ← empty list',
  '  for each start i from 0 to length(s) − total:',
  '    seen ← empty table',
  '    for j from 0 to k − 1:',
  '      word ← the wlen characters of s starting at i + j × wlen',
  '      if word is not in need then stop this window',
  '      seen[word] ← seen[word] + 1',
  '      if seen[word] > need[word] then stop this window',
  '    if every j was accepted then append i to result',
  '  return result',
]

export const python = `def findSubstring(s, words):
    wlen = len(words[0])
    k = len(words)
    total = wlen * k
    need = {}
    for w in words:
        need[w] = need.get(w, 0) + 1
    result = []
    for i in range(len(s) - total + 1):
        seen = {}
        for j in range(k):
            word = s[i + j * wlen : i + (j + 1) * wlen]
            if word not in need:
                break
            seen[word] = seen.get(word, 0) + 1
            if seen[word] > need[word]:
                break
        else:
            result.append(i)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 8, 5: 9, 6: 10, 7: 11, 8: 12, 9: 13, 10: 15, 11: 16, 12: 19, 13: 20 }
