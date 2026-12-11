export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj.s !== 'string' || typeof obj.x !== 'string' || typeof obj.y !== 'string') throw new Error('Use an object with string fields s, x and y.')
  const { s, x, y } = obj
  if (s.length < 1 || s.length > 16) throw new Error('Use s with 1 to 16 letters for the visualization.')
  if (!/^[a-z]+$/.test(s)) throw new Error('s must use lowercase letters a to z only.')
  if (!/^[a-z]$/.test(x) || !/^[a-z]$/.test(y)) throw new Error('x and y must each be one lowercase letter.')
  if (x === y) throw new Error('x and y must be different letters.')
  return { s, x, y }
}

export function buildTrace(input) {
  const { s, y } = input
  const frames = []
  const ys = []
  const others = []
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c === y) {
      ys.push(c)
      frames.push({ pythonLine: 2, phase: 'pick', activeLine: L('if c is y'), index: i, letter: c, message: `${c} goes to the front group, ahead of every x.` })
    } else {
      others.push(c)
      frames.push({ pythonLine: 3, phase: 'keep', activeLine: L('otherwise append c'), index: i, letter: c, message: `${c} keeps its place in the rest of the string.` })
    }
  }
  const result = [...ys, ...others].join('')
  frames.push({ pythonLine: 4, phase: 'done', activeLine: L('return the result'), index: -1, letter: null, message: `Rearranged string: ${result}.` })
  return { input, result, frames }
}

export const code = `rearrange string to avoid character pair(s, x, y)
  set ys and others to empty lists
  for each letter c in s in order do
    if c is y then append c to ys
    otherwise append c to others
  join ys followed by others
  return the result`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def rearrange_string_to_avoid_pair(s, x, y):
    ys = [c for c in s if c == y]
    others = [c for c in s if c != y]
    return ''.join(ys + others)
`

const sortByLetter = `def rearrange_string_to_avoid_pair(s, x, y):
    return ''.join(sorted(s, key=lambda c: c != y))
`

const swapPartition = `def rearrange_string_to_avoid_pair(s, x, y):
    letters = list(s)
    front = 0
    for k in range(len(letters)):
        if letters[k] == y:
            letters[front], letters[k] = letters[k], letters[front]
            front += 1
    return ''.join(letters)
`

export const alternatives = [
  {
    id: 'stable-sort-by-letter',
    name: "Stable sort with a letter key",
    intuition: "Sort the letters with a key that is False for y and True for everything else. Python's sort is stable, so the y letters move to the front and the other letters keep their relative order, which gives the same result as the partition.",
    time: "O(n log n)",
    space: "O(n)",
    code: sortByLetter,
    python: sortByLetter,
  },
  {
    id: 'swap-partition',
    name: "In-place swap partition",
    intuition: "Keep a boundary index for the next free slot at the front. Scan the letters, and whenever one equals y, swap it into the boundary slot and advance the boundary, as in the partition step of quicksort. Only the boundary and scan indices are extra, though the swaps do not keep the other letters in their original order.",
    time: "O(n)",
    space: "O(1) extra besides the output list",
    code: swapPartition,
    python: swapPartition,
  },
]
