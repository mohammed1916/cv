// Breadth-first search layers the words by distance from beginWord. Every edge that enters
// the layer of its target word is kept as a parent link; walking parent links back from endWord
// lists every shortest transformation sequence.

export const phases = [
  { id: 'start', label: 'Start', description: 'Put the word list in a set and check that endWord is in it. Without it no sequence can end there.' },
  { id: 'expand', label: 'Expand a word', description: 'Each word in the current layer tries every one-letter change. A dictionary word not seen before joins the next layer, and each edge into the shortest distance is recorded as a parent.' },
  { id: 'layer', label: 'Finish a layer', description: 'The whole layer has been expanded. Stop once endWord is discovered, because longer routes cannot be shortest.' },
  { id: 'trace', label: 'Trace back', description: 'Walk parent links from endWord back to beginWord. Each complete walk is one shortest sequence.' },
  { id: 'done', label: 'Complete', description: 'Return every shortest sequence, sorted.' },
]

// Official constraints: words are lowercase, all the same length from 1 to 5 letters,
// beginWord differs from endWord, and wordList has 1 to 500 distinct words.
const WORD = /^[a-z]{1,5}$/
const MAX_WORDS = 500

export function parseInput(input) {
  let value = input
  if (typeof input === 'string') {
    try {
      value = JSON.parse(input)
    } catch {
      throw new Error('Enter an object such as {"beginWord": "hit", "endWord": "cog", "wordList": ["hot", "cog"]}.')
    }
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('The input must be an object with beginWord, endWord and wordList.')
  const { beginWord, endWord, wordList } = value
  if (typeof beginWord !== 'string' || !WORD.test(beginWord)) throw new Error('beginWord must be 1 to 5 lowercase letters.')
  if (typeof endWord !== 'string' || !WORD.test(endWord)) throw new Error('endWord must be 1 to 5 lowercase letters.')
  if (endWord.length !== beginWord.length) throw new Error('endWord must have the same length as beginWord.')
  if (beginWord === endWord) throw new Error('beginWord and endWord must differ.')
  if (!Array.isArray(wordList)) throw new Error('wordList must be an array.')
  if (wordList.length < 1 || wordList.length > MAX_WORDS) throw new Error(`wordList must hold 1 to ${MAX_WORDS} words.`)
  if (!wordList.every(word => typeof word === 'string' && WORD.test(word) && word.length === beginWord.length)) {
    throw new Error('Every word must be lowercase and the same length as beginWord.')
  }
  if (new Set(wordList).size !== wordList.length) throw new Error('wordList must not repeat a word.')
  return { beginWord, endWord, wordList: [...wordList] }
}

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz'
function oneLetterChanges(word) {
  const out = []
  for (let i = 0; i < word.length; i++) {
    for (const ch of ALPHABET) if (ch !== word[i]) out.push(word.slice(0, i) + ch + word.slice(i + 1))
  }
  return out
}

export function buildTrace({ beginWord, endWord, wordList }) {
  const dict = new Set(wordList)
  const frames = []
  const layers = [[beginWord]]
  const dist = new Map([[beginWord, 0]])
  const parents = new Map()
  const snapshotDist = () => Object.fromEntries(dist)
  const push = fields => frames.push({ layers: layers.map(layer => [...layer]), dist: snapshotDist(), paths: [], path: [], ...fields, why: fields.why, compare: fields.compare ?? null })

  const endListed = dict.has(endWord)
  push({
    phase: 'start', activeLine: 2, layer: [beginWord], depth: 0, focus: null, neighbours: [], discovered: [], from: null, to: null,
    why: endListed
      ? `${endWord} is in the list, so a route can end there. Only list words can sit between ${beginWord} and ${endWord}.`
      : `${endWord} is not in the list, so no step can reach it. The search will end with an empty answer.`,
    compare: { left: { label: 'endWord in word list', value: endListed }, right: { label: 'Required', value: true }, op: '=', verdict: endListed ? 'It is listed, so a sequence may end there.' : 'It is not listed, so no sequence can end there.' },
    message: endListed
      ? `Begin at ${beginWord} and aim for ${endWord}. Only list words can be intermediate steps.`
      : `${endWord} is not in the list, so no sequence can end there.`,
  })

  if (!endListed) {
    push({ phase: 'done', activeLine: 3, layer: [], depth: 0, focus: null, neighbours: [], discovered: [], from: null, to: null,
      why: `The loop never starts because ${endWord} is missing from the list. The answer is an empty list.`,
      message: `${endWord} is not in the word list. The answer is an empty list.` })
    return { input: { beginWord, endWord, wordList }, result: [], frames }
  }

  let layer = [beginWord]
  let depth = 0
  while (layer.length > 0 && !dist.has(endWord)) {
    const next = []
    for (const word of layer) {
      const neighbours = oneLetterChanges(word).filter(candidate => dict.has(candidate))
      const discovered = []
      for (const neighbour of neighbours) {
        if (!dist.has(neighbour)) {
          dist.set(neighbour, dist.get(word) + 1)
          parents.set(neighbour, [])
          next.push(neighbour)
          discovered.push(neighbour)
        }
        if (dist.get(neighbour) === dist.get(word) + 1) parents.get(neighbour).push(word)
      }
      push({
        phase: 'expand', activeLine: 8, layer: [...layer], depth, focus: word, neighbours, discovered, from: word, to: null,
        why: neighbours.length
          ? `Each one-letter change of ${word} is checked against the list. ${discovered.length ? `Unseen ones (${discovered.join(', ')}) enter distance ${depth + 1}.` : `None are unseen, so nothing new joins distance ${depth + 1}.`} Any neighbour already at distance ${depth + 1} keeps ${word} as a parent.`
          : `${word} has no list word one letter away, so it adds no links and no new words.`,
        message: `${word} is at distance ${depth}. Dictionary neighbours: ${neighbours.length ? neighbours.join(', ') : 'none'}. ${discovered.length ? `New at distance ${depth + 1}: ${discovered.join(', ')}.` : 'Nothing new.'}`,
      })
    }
    layer = next
    depth++
    layers.push([...layer])
    const reached = dist.has(endWord)
    push({
      phase: 'layer', activeLine: 11, layer: [...layer], depth, focus: null, neighbours: [], discovered: [], from: null, to: null,
      why: reached
        ? `The loop stops here because ${endWord} now has a distance, so every longer route is longer than the shortest. All parent links into layer ${depth} are recorded.`
        : `Layer ${depth} is finished with ${layer.length} new word${layer.length === 1 ? '' : 's'}. ${endWord} is not reached yet, so the loop repeats from this layer.`,
      compare: { left: { label: 'endWord in dist', value: reached }, right: { label: 'Required to stop', value: true }, op: '=', verdict: reached ? 'It is, so the loop stops.' : 'It is not, so the loop repeats.' },
      message: reached
        ? `Layer ${depth} contains ${endWord}. Stop expanding; every parent link into it is recorded.`
        : `Layer ${depth} is complete with ${layer.length} new word${layer.length === 1 ? '' : 's'}.`,
    })
  }

  const paths = []
  if (dist.has(endWord)) {
    const walk = (word, suffix) => {
      const path = [word, ...suffix]
      if (word === beginWord) {
        paths.push(path)
        push({ phase: 'trace', activeLine: 13, layer: [], depth, focus: null, neighbours: [], discovered: [], path, from: word, to: null,
          paths: paths.map(p => [...p]),
          why: `The walk stops here because ${word} is ${beginWord}, the start. This backtrack completes one shortest sequence.`,
          compare: { left: { label: 'Current word', value: word }, right: { label: 'beginWord', value: beginWord }, op: '=', verdict: 'They match, so this walk is complete.' },
          message: `Reached ${beginWord}. Sequence found: ${path.join(' → ')}.` })
        return
      }
      for (const prev of parents.get(word)) {
        push({ phase: 'trace', activeLine: 13, layer: [], depth, focus: null, neighbours: [], discovered: [], path, from: word, to: prev,
          paths: paths.map(p => [...p]),
          why: `${word} sits at distance ${dist.get(word)}, and ${prev} is one of its parents at distance ${dist.get(prev)}. Backtracking to ${prev} moves one step closer to ${beginWord}.`,
          message: `Step back from ${word} to its parent ${prev}, one step closer to ${beginWord}.` })
        walk(prev, path)
      }
    }
    walk(endWord, [])
  }

  const result = paths.sort((a, b) => {
    for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1
    return 0
  })
  push({
    phase: 'done', activeLine: 14, layer: [], depth, focus: null, neighbours: [], discovered: [], from: null, to: null,
    paths: result.map(p => [...p]),
    why: result.length
      ? `All backtracks are finished, so every shortest route is collected. They are sorted so the answer has one fixed order.`
      : `The loop stopped with no new words left, so ${endWord} cannot be reached and the answer is empty.`,
    message: result.length
      ? `${result.length} shortest sequence${result.length === 1 ? '' : 's'} found, each with ${result[0].length} words.`
      : `${endWord} cannot be reached from ${beginWord}, so the answer is empty.`,
  })
  return { input: { beginWord, endWord, wordList }, result, frames }
}

export const code = [
  'FUNCTION findLadders(begin, end, words)',
  '  dict ← set(words)',
  '  IF end is not in dict THEN RETURN []',
  '  layer ← [begin]; dist ← {begin: 0}; parents ← {}',
  '  WHILE layer is not empty AND end is not in dist',
  '    nxt ← []',
  '    FOR EACH word IN layer',
  '      FOR EACH nb IN one-letter changes of word that are in dict',
  '        IF nb is new THEN dist[nb] ← dist[word] + 1 and add nb to nxt',
  '        IF dist[nb] = dist[word] + 1 THEN add word to parents[nb]',
  '    layer ← nxt',
  '  IF end is not in dist THEN RETURN []',
  '  walk back from end through parents, collecting each path',
  '  RETURN sorted paths',
]

export const python = `def one_letter_changes(word):
    for i in range(len(word)):
        for ch in "abcdefghijklmnopqrstuvwxyz":
            if ch != word[i]:
                yield word[:i] + ch + word[i + 1:]

def find_ladders(begin, end, words):
    dict_ = set(words)
    if end not in dict_:
        return []
    layer = [begin]
    dist = {begin: 0}
    parents = {}
    while layer and end not in dist:
        nxt = []
        for word in layer:
            for nb in one_letter_changes(word):
                if nb not in dict_:
                    continue
                if nb not in dist:
                    dist[nb] = dist[word] + 1
                    parents[nb] = []
                    nxt.append(nb)
                if dist[nb] == dist[word] + 1:
                    parents[nb].append(word)
        layer = nxt
    if end not in dist:
        return []
    paths = []
    def walk(word, suffix):
        path = [word] + suffix
        if word == begin:
            paths.append(path)
            return
        for prev in parents[word]:
            walk(prev, path)
    walk(end, [])
    return sorted(paths)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 7, 2: 8, 3: 9, 4: 11, 5: 14, 6: 15, 7: 16, 8: 17, 9: 20, 10: 24, 11: 26, 12: 27, 13: 37, 14: 38 }
