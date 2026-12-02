export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Use a JSON object with n and ranges.')
  const { n, ranges } = data
  if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('n is an integer from 1 to 20.')
  if (!Array.isArray(ranges) || ranges.length !== n + 1) throw new Error('ranges must have n plus 1 entries.')
  if (ranges.some(v => !Number.isInteger(v) || v < 0 || v > 10)) throw new Error('Range values are integers from 0 to 10.')
  return { n, ranges }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function minTaps(n, ranges) {', 'def min_taps(n, ranges):'],
  ['  const spans = ranges.map((r, i) => ({ left: Math.max(0, i - r), right: Math.min(n, i + r) })).sort((p, q) => p.left - q.left || q.right - p.right)', '    spans = sorted((max(0, i - r), min(n, i + r)) for i, r in enumerate(ranges))'],
  ['  let covered = 0, farthest = 0, taps = 0, k = 0', '    covered = farthest = taps = k = 0'],
  ['  while (covered < n) {', '    while covered < n:'],
  ['    while (k < spans.length && spans[k].left <= covered) {', '        while k < len(spans) and spans[k][0] <= covered:'],
  ['      farthest = Math.max(farthest, spans[k].right); k++', '            farthest = max(farthest, spans[k][1]); k += 1'],
  ['    }', ''],
  ['    if (farthest <= covered) return -1', '        if farthest <= covered: return -1'],
  ['    taps++; covered = farthest', '        taps += 1; covered = farthest'],
  ['  }', ''],
  ['  return taps', '    return taps'],
  ['}', ''],
]
const codeLines = LINES.map(([js]) => js)
export const code = codeLines.map((text, index) => ({ line: index + 1, text }))
const L = s => codeLines.findIndex(c => c.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace(input) {
  const { n, ranges } = input
  const spans = ranges
    .map((r, i) => ({ i, left: Math.max(0, i - r), right: Math.min(n, i + r) }))
    .sort((p, q) => p.left - q.left || q.right - p.right)
  let covered = 0
  let farthest = 0
  let taps = 0
  let k = 0
  const frames = [{ phase: 'start', activeLine: L('let covered = 0'), pythonLine: P('covered = farthest'), covered, taps, farthest, message: 'Nothing is watered yet. The garden runs from 0 to n.',
    why: 'Nothing is covered yet, so the walk starts at point 0 and must push the covered point to n.',
    compare: { left: { label: 'Covered', value: covered }, right: { label: 'Garden length', value: n }, op: '<', verdict: 'Not fully watered, so the loop runs.' } }]
  while (covered < n) {
    while (k < spans.length && spans[k].left <= covered) {
      farthest = Math.max(farthest, spans[k].right)
      k += 1
    }
    if (farthest <= covered) {
      frames.push({ phase: 'stuck', activeLine: L('if (farthest <= covered)'), pythonLine: P('return -1'), covered, taps, farthest, message: `No tap reaches past ${covered}, so the garden cannot be watered.`,
        why: `Every tap starting at or before ${covered} ends at or before ${covered}, so no step can move the covered point forward.`,
        compare: { left: { label: 'Farthest reach', value: farthest }, right: { label: 'Covered', value: covered }, op: '<=', verdict: 'Nothing reaches further, so the answer is -1.' } })
      return { input, result: -1, frames }
    }
    const previousCovered = covered
    taps += 1
    covered = farthest
    frames.push({ phase: 'open', activeLine: L('taps++'), pythonLine: P('taps += 1'), covered, taps, farthest, message: `Open another tap; the watered range now reaches ${covered}.`,
      why: `The farthest reach from the taps seen so far is ${farthest}, so opening that tap extends the watered range as far as possible.`,
      compare: { left: { label: 'Farthest reach', value: farthest }, right: { label: 'Previous covered', value: previousCovered }, op: '>', verdict: 'It reaches past the old covered point, so the covered point moves forward.' } })
  }
  frames.push({ phase: 'done', activeLine: L('return taps'), pythonLine: P('return taps'), covered, taps, farthest, message: `Fewest taps: ${taps}.`,
    why: 'The covered point has reached the end of the garden using the fewest taps the greedy choice allows.',
    compare: { left: { label: 'Covered', value: covered }, right: { label: 'Garden length', value: n }, op: '>=', verdict: 'The whole garden is watered, so the tap count is the answer.' } })
  return { input, result: taps, frames }
}
