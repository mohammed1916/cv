export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 12) throw new Error('Use 1 to 12 values.')
  const sorted = [...arr].sort((a, b) => a - b)
  if (sorted.some((v, i) => v !== i + 1)) throw new Error('The values must be a permutation of 1 to n.')
  return arr
}

export function buildTrace(arr) {
  const a = [...arr]
  const flips = []
  const frames = [{ phase: 'start', why: 'We repeat for each size from n down to 2. Each round brings the largest unsorted value to the front, then flips it into place. The repeat stops when size reaches 1.', activeLine: L('set a to a copy'), pythonLine: 2, array: [...a], flip: null, message: 'Place the largest unsorted value at the end using at most two prefix reversals.' }]
  const flip = (k, line, py, why) => {
    for (let i = 0, j = k - 1; i < j; i++, j--) [a[i], a[j]] = [a[j], a[i]]
    flips.push(k)
    frames.push({ phase: 'flip', why, activeLine: line, pythonLine: py, array: [...a], flip: k, message: `Reverse the first ${k} value(s).` })
  }
  for (let size = a.length; size > 1; size--) {
    // The values above `size` are already in place, so the largest remaining value is `size`.
    const at = a.indexOf(size)
    frames.push({ phase: 'find', why: at === size - 1 ? `${size} is already at position ${size}, the last unsorted slot, so this round is skipped.` : `${size} is the largest unsorted value and sits at position ${at + 1}, not at its final position ${size}.`, compare: { left: { label: 'Position of largest', value: at + 1 }, right: { label: 'Final position', value: size }, op: at === size - 1 ? '=' : '≠', verdict: at === size - 1 ? 'Already in place, so the round is skipped.' : 'Not in place, so it must move.' }, activeLine: L('set index to the position'), pythonLine: 8, array: [...a], flip: null, message: `${size} is the largest unsorted value and sits at position ${at + 1}.` })
    if (at === size - 1) continue
    if (at !== 0) flip(at + 1, L('if index is not 0'), 12, `${size} is at position ${at + 1}, so reversing the first ${at + 1} value(s) moves it to the front.`)
    flip(size, L('reverse(size)'), 13, `${size} is now at the front, so reversing the first ${size} value(s) moves it to position ${size}, where it stays.`)
  }
  frames.push({ phase: 'done', why: 'The loop stops here because size has reached 1. Every value is now in place, and the recorded flips sort the array.', activeLine: L('return flips'), pythonLine: 14, array: [...a], flip: null, message: `Sorted with ${flips.length} flip(s).` })
  return { input: arr, result: flips, sorted: a, frames }
}

export const code = `pancakeSort(arr) returns the list of prefix reversals that sorts arr
  set a to a copy of arr, and set flips to an empty list
  define reverse(k): reverse the first k values of a, and record k in flips
  for each size from n down to 2
    set index to the position of size in a
    if index is size minus 1, then skip this size
    if index is not 0, then reverse(index plus 1)
    reverse(size)
  return flips`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def pancake_sort(arr):
    a = list(arr)
    flips = []
    def reverse(k):
        a[:k] = a[:k][::-1]
        flips.append(k)
    for size in range(len(a), 1, -1):
        index = a.index(size)
        if index == size - 1:
            continue
        if index:
            reverse(index + 1)
        reverse(size)
    return flips`
