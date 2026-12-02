// Independently authored sliding-window walkthrough. The strings and budgets are our own sample data.
const MAX_LENGTH = 40

export const code = [
  { line: 1, text: "function equalSubstring(s, t, maxCost) {" },
  { line: 2, text: "  const cost = [...s].map((ch, i) => Math.abs(ch.charCodeAt(0) - t.charCodeAt(i)))" },
  { line: 3, text: "  let left = 0" },
  { line: 4, text: "  let spent = 0" },
  { line: 5, text: "  let best = 0" },
  { line: 6, text: "  for (let right = 0; right < s.length; right++) {" },
  { line: 7, text: "    spent += cost[right]" },
  { line: 8, text: "    while (spent > maxCost) {" },
  { line: 9, text: "      spent -= cost[left]" },
  { line: 10, text: "      left += 1" },
  { line: 11, text: "    }" },
  { line: 12, text: "    best = Math.max(best, right - left + 1)" },
  { line: 13, text: "  }" },
  { line: 14, text: "  return best" },
  { line: 15, text: "}" },
]

export const python = `def equal_substring(s, t, maxCost):
    costs = [abs(ord(a) - ord(b)) for a, b in zip(s, t)]
    left = 0
    spent = 0
    best = 0
    for right in range(len(s)):
        spent += costs[right]
        while spent > maxCost:
            spent -= costs[left]
            left += 1
        best = max(best, right - left + 1)
    return best`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 10, 12: 11, 13: 11, 14: 12, 15: 12 }

export const phases = [
  { id: 'start', label: 'Costs', description: 'Price every position by its character distance. Nothing is spent yet.' },
  { id: 'inspect', label: 'Extend window', description: 'Add the next position to the window and charge its cost.' },
  { id: 'update', label: 'Shrink or record', description: 'Drop positions from the left while over budget, then record the longest window.' },
  { id: 'done', label: 'Result', description: 'Return the longest window that fits the budget.' },
]

export const inputLabel = 'Object with s, t and maxCost (JSON), e.g. {"s":"abc","t":"abd","maxCost":1}'
export const complexity = 'O(n) time and O(n) memory for the cost array. Each position enters and leaves the window at most once. The visualization accepts up to 40 letters.'
export const examples = [
  { label: 'Budget grows and shrinks across different costs', input: '{"s":"cedarforest","t":"befbsdorftu","maxCost":7}' },
  { label: 'Zero budget keeps only equal positions', input: '{"s":"abccdef","t":"abzzdef","maxCost":0}' },
  { label: 'All positions fit', input: '{"s":"moss","t":"nptt","maxCost":20}' },
  { label: 'No position fits', input: '{"s":"aaaa","t":"zzzz","maxCost":4}' },
  { label: 'Single letter change', input: '{\"s\":\"a\",\"t\":\"z\",\"maxCost\":25}' },
  { label: 'Identical strings need no cost', input: '{\"s\":\"abc\",\"t\":\"abc\",\"maxCost\":0}' },
  { label: 'Largest allowed budget', input: '{\"s\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\",\"t\":\"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz\",\"maxCost\":100}' },
  { label: 'Long run: 40 letters', input: '{\"s\":\"swyjmwajazxzrrvosrbwjlbwvzzgtwekbxahjdho\",\"t\":\"ctodqcrsdglvvrrhilcvttqcpldvplvcyattzkmd\",\"maxCost\":100}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || typeof input.s !== 'string' || typeof input.t !== 'string') {
    throw new Error('Use an object with string s and t, plus maxCost, such as {"s":"abc","t":"abd","maxCost":1}.')
  }
  const { s, t, maxCost } = input
  if (!/^[a-z]{1,40}$/.test(s) || !/^[a-z]{1,40}$/.test(t)) throw new Error('s and t must be 1 to 40 lowercase letters.')
  if (s.length !== t.length) throw new Error('s and t must have the same length.')
  if (!Number.isInteger(maxCost) || maxCost < 0 || maxCost > 100) throw new Error('maxCost must be an integer from 0 to 100.')
  return { s, t, maxCost }
}

export function buildTrace({ s, t, maxCost }) {
  const n = s.length
  const cost = [...s].map((ch, i) => Math.abs(ch.charCodeAt(0) - t.charCodeAt(i)))
  const frames = []
  let left = 0
  let spent = 0
  let best = 0
  const snap = (right, extra = {}) => ({
    cost: [...cost], left, right, spent, best, maxCost, window: right >= 0 ? [left, right] : [], ...extra,
  })
  const budget = (used) => ({
    left: { label: 'Spent', value: used }, right: { label: 'Budget', value: maxCost }, op: '<=',
  })
  frames.push({ phase: 'start', activeLine: 2, message: `Each position costs its character distance. The budget is ${maxCost}.`,
    why: 'Every position has a fixed cost before the window moves, so the window only has to track a running total of those costs.',
    compare: null, snapshot: snap(-1) })
  for (let right = 0; right < n; right++) {
    spent += cost[right]
    frames.push({ phase: 'inspect', activeLine: 7, message: `Include position ${right} (cost ${cost[right]}). Spent ${spent} of ${maxCost}.`,
      why: 'Extending the window to the right adds one position. Its cost joins the total that must stay within the budget.',
      compare: { ...budget(spent), verdict: spent <= maxCost ? 'Still within budget, so the window stays as it is.' : 'Over budget, so shrink from the left.' },
      snapshot: snap(right) })
    while (spent > maxCost) {
      spent -= cost[left]
      left += 1
      frames.push({ phase: 'update', activeLine: 9, message: `Over budget: drop position ${left - 1} (cost ${cost[left - 1]}). Spent ${spent}.`,
        why: 'Costs are never negative, so removing a position from the left can only lower the total. Dropping from the left is the only way back within budget.',
        compare: { ...budget(spent), verdict: spent <= maxCost ? 'Within budget now, so the loop stops.' : 'Still over budget, so drop another position.' },
        snapshot: snap(right) })
    }
    const previousBest = best
    best = Math.max(best, right - left + 1)
    frames.push({ phase: 'update', activeLine: 12, message: `Window ${left} to ${right} has length ${right - left + 1}. Best is ${best}.`,
      why: 'A window that fits the budget is a candidate answer. We keep the longest one seen so far.',
      compare: { left: { label: 'Window length', value: right - left + 1 }, right: { label: 'Best so far', value: previousBest }, op: '>',
        verdict: right - left + 1 > previousBest ? 'It is longer, so it becomes the best.' : 'It is not longer, so the best stays.' },
      snapshot: snap(right) })
  }
  frames.push({ phase: 'done', activeLine: 14, message: `Return ${best}.`,
    why: 'Every position has been processed, so the longest window seen is the answer.',
    compare: null, snapshot: snap(n - 1) })
  return { input: { s, t, maxCost }, result: best, frames }
}
