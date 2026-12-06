export function parseInput(text) {
  const data = JSON.parse(text)
  const { words, k } = data ?? {}
  if (!Array.isArray(words) || words.length < 1 || words.length > 500 || words.some(w => typeof w !== 'string' || !/^[a-z]{1,10}$/.test(w))) throw new Error('words must be 1–500 lowercase words of up to 10 letters.')
  const unique = new Set(words).size
  if (!Number.isInteger(k) || k < 1 || k > unique) throw new Error(`k must be an integer from 1 to ${unique} (the number of distinct words).`)
  return { words, k }
}

// Count each word. Sort by count (highest first), breaking ties alphabetically, then keep the first k.
export function buildTrace({ words, k }) {
  const count = new Map()
  const frames = [{ phase: 'start', entries: [], chosen: [], activeLine: L('const count = new Map()'), pythonLine: P('count = Counter'), why: 'Ranking needs a count for every distinct word, so we start with an empty tally and add each word in turn.', message: 'Count every word.' }]
  for (const w of words) {
    count.set(w, (count.get(w) ?? 0) + 1)
    frames.push({ phase: 'count', word: w, index: frames.length - 1, entries: [...count].map(([word, c]) => ({ word, count: c })), chosen: [], activeLine: L('count.set(w'), pythonLine: P('count = Counter'),why: `"${w}" appears once more, so its count rises to ${count.get(w)}. Ranking waits until every word has been counted.`, message: `${w}: now ${count.get(w)}.` })
  }
  const sorted = [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : a > b ? 1 : 0))
  const entries = sorted.map(word => ({ word, count: count.get(word) }))
  const compare = sorted.length > 1 ? { left: { label: `"${sorted[0]}" count`, value: count.get(sorted[0]) }, right: { label: `"${sorted[1]}" count`, value: count.get(sorted[1]) }, op: '>=', verdict: 'Higher counts rank first. Equal counts fall back to alphabetical order, so the front of the list is the answer.' } : null
  frames.push({ phase: 'sort', entries, chosen: [], activeLine: L('.sort('), pythonLine: P('sorted('), why: 'Two words can share a count, so the sort needs a second key. Count descending first, then word ascending, so ties come out alphabetically.', compare, message: 'Sort by count, then alphabetically.' })
  const result = sorted.slice(0, k)
  frames.push({ phase: 'done', entries, chosen: result, result, activeLine: L('return'), pythonLine: P('return'), why: `The loop stops here because the list is already ranked. Taking the first ${k} gives the answer, and the ranking is final.`, message: `Top ${k}: ${result.join(', ')}.` })
  return { input: { words, k }, result, frames }
}

const SOURCE = `function topKFrequent(words, k) {
  const count = new Map()
  for (const w of words) count.set(w, (count.get(w) ?? 0) + 1)
  const sorted = [...count.keys()].sort((a, b) => count.get(b) - count.get(a) || (a < b ? -1 : a > b ? 1 : 0))
  return sorted.slice(0, k)
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import Counter


def top_k_frequent(words, k):
    count = Counter(words)
    ordered = sorted(count, key=lambda w: (-count[w], w))
    return ordered[:k]`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
