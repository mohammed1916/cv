export function parseInput(text) {
  const a = JSON.parse(text)
  if (!Array.isArray(a) || a.length < 1 || a.length > 60 || a.some(v => !Number.isInteger(v) || v < 0 || v > 10000)) throw new Error('Enter a JSON array of 1-60 integers between 0 and 10000 (visualization cap: 60).')
  return a
}
export function buildTrace(arr) {
  const n = arr.length
  const up = new Array(n).fill(0), down = new Array(n).fill(0)
  const frames = []
  const push = (phase, activeLine, pythonLine, message, extra = {}) => frames.push({ phase, activeLine, pythonLine, message, up: [...up], down: [...down], index: -1, best: extra.best ?? 0, ...extra })
  push('start', 3, 4, 'up[i] = length of the strictly increasing run ending at i (steps taken uphill); down[i] = steps downhill starting at i.', { why: 'We do this step and repeat it until every index has been checked for a peak, then we return the longest mountain. First we create two arrays of zeros, up and down, and nothing is counted yet.' })
  for (let i = 1; i < n; i++) {
    const a = arr[i - 1], b = arr[i]
    if (arr[i] > arr[i - 1]) {
      up[i] = up[i - 1] + 1
      push('up', 5, 7, `${a} is below ${b}: still climbing, up[${i}] = up[${i - 1}] + 1 = ${up[i]}.`, { index: i,
        why: `We compare arr[${i - 1}] = ${a} with arr[${i}] = ${b}, because a climb needs each step to go strictly up. ${a} is below ${b}, so the climb continues and up[${i}] takes the count at ${i - 1} plus one.`,
        compare: { left: { label: `arr[${i - 1}]`, value: a }, right: { label: `arr[${i}]`, value: b }, op: '<', verdict: 'Strictly lower, so the climb continues.' } })
    } else push('up', 6, 6, `${a} is not below ${b}: the climb breaks, up[${i}] stays 0.`, { index: i,
      why: `We compare arr[${i - 1}] = ${a} with arr[${i}] = ${b}. ${a} is not below ${b}, so the strictly increasing run breaks here and up[${i}] stays 0.`,
      compare: { left: { label: `arr[${i - 1}]`, value: a }, right: { label: `arr[${i}]`, value: b }, op: '>=', verdict: 'Not strictly lower, so the climb resets.' } })
  }
  for (let i = n - 2; i >= 0; i--) {
    const a = arr[i], b = arr[i + 1]
    if (arr[i] > arr[i + 1]) {
      down[i] = down[i + 1] + 1
      push('down', 8, 10, `${a} is above ${b}: descending, down[${i}] = down[${i + 1}] + 1 = ${down[i]}.`, { index: i,
        why: `The scan now runs right to left. We compare arr[${i}] = ${a} with arr[${i + 1}] = ${b}. ${a} is above ${b}, so the descent continues and down[${i}] takes the count at ${i + 1} plus one.`,
        compare: { left: { label: `arr[${i}]`, value: a }, right: { label: `arr[${i + 1}]`, value: b }, op: '>', verdict: 'Strictly higher, so the descent continues.' } })
    } else push('down', 9, 9, `${a} is not above ${b}: the descent breaks, down[${i}] stays 0.`, { index: i,
      why: `We compare arr[${i}] = ${a} with arr[${i + 1}] = ${b}. ${a} is not above ${b}, so there is no descent starting at ${i} and down[${i}] stays 0.`,
      compare: { left: { label: `arr[${i}]`, value: a }, right: { label: `arr[${i + 1}]`, value: b }, op: '<=', verdict: 'Not strictly higher, so the descent resets.' } })
  }
  let best = 0
  for (let i = 0; i < n; i++) {
    if (up[i] && down[i]) {
      const len = up[i] + down[i] + 1
      const prev = best
      const improved = len > best
      best = Math.max(best, len)
      push('peak', 13, 14, `Index ${i} has a climb of ${up[i]} and a descent of ${down[i]}: a mountain of length ${up[i]} + ${down[i]} + 1 = ${len}${improved ? ', a new best' : ''}.`, { index: i, best,
        why: `Index ${i} has a climb of ${up[i]} on its left and a descent of ${down[i]} on its right, so the mountain through it has ${up[i]} + ${down[i]} + 1 = ${len} values. We compare that with the best so far, ${prev}.`,
        compare: { left: { label: 'Mountain length', value: len }, right: { label: 'Best before', value: prev }, op: improved ? '>' : '<=', verdict: improved ? 'Longer, so it becomes the best.' : 'Not longer, so the best stays.' } })
    } else push('skip', 14, 13, `Index ${i} is not a peak (up = ${up[i]}, down = ${down[i]}): a peak needs both a climb and a descent.`, { index: i, best,
      why: `Index ${i} is not a peak: up is ${up[i]} and down is ${down[i]}. A peak needs both to be positive, so this index is skipped and best stays ${best}.` })
  }
  push('done', 15, 15, `The longest mountain has length ${best}${best ? '' : ' (no mountain exists)'}.`, { best,
    why: `The loop stops here because every index from 0 to ${n - 1} has been checked. The longest mountain has length ${best}${best ? '' : ', so no index had both a climb and a descent'}.` })
  return { input: [...arr], result: best, frames }
}
export const code = `function longestMountain(arr)
  set n to the length of arr
  create up and down arrays of zeros, one entry per index
  for i from 1 to n - 1, scanning left to right
    if arr[i - 1] is below arr[i] then set up[i] to up[i - 1] + 1
    otherwise leave up[i] at 0
  for i from n - 2 down to 0, scanning right to left
    if arr[i] is above arr[i + 1] then set down[i] to down[i + 1] + 1
    otherwise leave down[i] at 0
  set best to 0
  for each index i
    if up[i] and down[i] are both positive then
      set best to the larger of best and up[i] + down[i] + 1
    otherwise skip i, because it is not a peak
  return best`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def longest_mountain(arr):
    n = len(arr)
    up = [0] * n
    down = [0] * n
    for i in range(1, n):
        if arr[i] > arr[i - 1]:
            up[i] = up[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if arr[i] > arr[i + 1]:
            down[i] = down[i + 1] + 1
    best = 0
    for i in range(n):
        if up[i] and down[i]:
            best = max(best, up[i] + down[i] + 1)
    return best
`
