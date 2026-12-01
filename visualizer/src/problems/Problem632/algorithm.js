export function parseInput(text) {
  const lists = JSON.parse(text)
  if (!Array.isArray(lists) || lists.length < 2 || lists.length > 12) throw new Error('Enter a JSON array of 2–12 sorted lists.')
  for (const list of lists) {
    if (!Array.isArray(list) || list.length < 1 || list.length > 12) throw new Error('Each list needs 1–12 integers.')
    if (list.some((v, i) => !Number.isInteger(v) || Math.abs(v) > 100000 || (i && v < list[i - 1]))) throw new Error('Each list must be sorted non-decreasing integers with |v| ≤ 100,000.')
  }
  return lists
}

// Keep one pointer per list. The range's low end is the smallest current value; the high end is the largest.
export function buildTrace(lists) {
  const pointers = lists.map(() => 0)
  const current = () => lists.map((list, i) => list[pointers[i]])
  let best = null
  const frames = [{ phase: 'start', why: 'We move the smallest pointer forward and repeat until one list runs out of values. Here each list points at its first value, and no range has been measured yet.', pointers: [...pointers], values: current(), range: null, best: null, activeLine: L('pointers = a list of 0'), pythonLine: 2, message: 'Start each list at its first value.' }]
  for (;;) {
    const values = current()
    const low = Math.min(...values), high = Math.max(...values)
    const range = [low, high]
    const prev = best
    if (!best || high - low < best[1] - best[0] || (high - low === best[1] - best[0] && low < best[0])) best = range
    const improved = best === range
    const compare = prev ? { left: { label: 'Window width', value: high - low }, right: { label: 'Best width', value: prev[1] - prev[0] }, op: high - low < prev[1] - prev[0] ? '<' : high - low === prev[1] - prev[0] ? '=' : '>', verdict: improved ? 'Narrower, or equally narrow with a smaller low, so it becomes the best.' : 'Not narrower, so the best stays.' } : null
    frames.push({ phase: 'window', why: `The window [${low}, ${high}] must touch one value from every list, and its width is ${high - low}. ${prev ? (improved ? 'It beats the best so far, so it replaces it.' : 'It does not beat the best so far.') : 'It is the first window, so it is the best so far.'}`, compare, pointers: [...pointers], values, range, best: [...best], activeLine: L('if best is nothing'), pythonLine: 7, message: `Window [${low}, ${high}] (width ${high - low}).` })
    const minList = values.indexOf(low)
    if (pointers[minList] + 1 >= lists[minList].length) break
    pointers[minList]++
    frames.push({ phase: 'advance', why: `List ${minList} holds the smallest value ${low}. Moving any other pointer cannot raise the low end, so only this list moves forward, to ${lists[minList][pointers[minList]]}.`, pointers: [...pointers], values: current(), range: [low, high], best: [...best], activeLine: L('add 1 to pointers[i]'), pythonLine: 12, message: `Advance list ${minList} past ${low}: it was the smallest, so only it can narrow the window.` })
  }
  frames.push({ phase: 'done', why: `The loop stops here because the smallest list has no value left after its pointer, so no window can cover every list any further. The narrowest range found is [${best[0]}, ${best[1]}].`, pointers: [...pointers], values: current(), range: best, best: [...best], result: best, activeLine: L('return best'), pythonLine: 11, message: `Smallest range: [${best[0]}, ${best[1]}].` })
  return { input: lists, result: best, frames }
}

export const code = `pointers = a list of 0, one pointer per list
best = nothing yet
repeat forever:
  values = the value under each list's pointer
  low = the smallest of values
  high = the largest of values
  if best is nothing, or high - low is narrower than best, or equally narrow with a smaller low:
    best = [low, high]
  i = the list whose value is low (the first one)
  if pointers[i] is already the last index of list i:
    return best
  add 1 to pointers[i]`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def smallest_range(nums):
    pointers = [0] * len(nums)
    best = None
    while True:
        values = [nums[i][p] for i, p in enumerate(pointers)]
        low, high = min(values), max(values)
        if best is None or high - low < best[1] - best[0] or (high - low == best[1] - best[0] and low < best[0]):
            best = (low, high)
        i = values.index(low)
        if pointers[i] + 1 >= len(nums[i]):
            return list(best)
        pointers[i] += 1`
