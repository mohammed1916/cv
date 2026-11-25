// Fisher-Yates shuffle: walk i from the end to the start, swap array[i] with a random j in [0, i].
// The visual uses a seeded generator so every run is reproducible; the solver accepts any seed.

export const DEFAULT_SEED = 384

export function mulberry32(seed) {
  let a = seed | 0
  return function next() {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const phases = [
  { id: 'init', label: 'Start', description: 'Keep the original order and a working copy that will be shuffled.' },
  { id: 'loop', label: 'Next position', description: 'Walk i from the last index down to 1. Positions after i are final.' },
  { id: 'select', label: 'Pick j', description: 'Choose j uniformly from 0 to i, inclusive.' },
  { id: 'swap', label: 'Swap', description: 'Exchange array[i] and array[j]; position i is now final.' },
  { id: 'complete', label: 'Complete', description: 'Return the shuffled working copy.' },
]

// Official constraints (verified against local reference): 1 <= length <= 50, values in [-10^6, 10^6], all distinct.
// Boundary preset: an empty array is accepted so the authored empty case can be shown; it has no swaps.
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of integers, for example [3,1,2].')
  }
  if (!Array.isArray(values)) throw new Error('nums must be an array.')
  if (values.length > 50) throw new Error('The official limit is at most 50 values.')
  if (!values.every(v => Number.isInteger(v) && Math.abs(v) <= 1000000)) throw new Error('Each value must be an integer in [-1000000, 1000000].')
  if (new Set(values).size !== values.length) throw new Error('All values must be distinct.')
  return values
}

export function buildTrace(nums, seed = DEFAULT_SEED) {
  const random = mulberry32(seed)
  const n = nums.length
  const original = [...nums]
  const array = [...nums]
  const frames = []
  const push = fields => frames.push({ array: [...array], original, i: -1, j: -1, lockedFrom: n, ...fields })

  push({ phase: 'init', activeLine: 1, message: `Copy the ${n} values: the original order is kept for reset.` })
  if (n < 2) {
    push({ phase: 'complete', activeLine: 6, result: [...array], message: 'Nothing to swap: return the array as it is.' })
    return { input: original, result: [...array], frames }
  }

  for (let i = n - 1; i >= 1; i--) {
    push({ phase: 'loop', activeLine: 3, i, lockedFrom: i + 1, message: `Position ${i} is next. Positions ${i + 1} to ${n - 1} are final.` })
    const j = Math.floor(random() * (i + 1))
    push({ phase: 'select', activeLine: 4, i, j, lockedFrom: i + 1, message: `Pick j = ${j} from 0 to ${i}.` })
    push({ phase: 'swap', activeLine: 5, i, j, lockedFrom: i + 1, message: `Swap array[${i}] = ${array[i]} with array[${j}] = ${array[j]}.` })
    ;[array[i], array[j]] = [array[j], array[i]]
    push({ phase: 'swap', activeLine: 5, i, j, lockedFrom: i, message: `After the swap, position ${i} holds ${array[i]} and is final.` })
  }

  push({ phase: 'complete', activeLine: 6, result: [...array], lockedFrom: 0, message: `Shuffle complete: [${array.join(', ')}].` })
  return { input: original, result: [...array], frames }
}

export const code = [
  'SAVE original ← copy of nums; array ← copy of nums',
  'FUNCTION shuffle()',
  '  FOR i FROM length(array) − 1 DOWN TO 1',
  '    j ← random integer from 0 to i',
  '    SWAP array[i] and array[j]',
  '  RETURN array',
  'FUNCTION reset()',
  '  array ← copy of original',
  '  RETURN array',
]

export const python = `import random

class Solution:
    def __init__(self, nums):
        self.original = nums[:]
        self.array = nums[:]

    def shuffle(self):
        for i in range(len(self.array) - 1, 0, -1):
            j = random.randint(0, i)
            self.array[i], self.array[j] = self.array[j], self.array[i]
        return self.array

    def reset(self):
        self.array = self.original[:]
        return self.array`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 5, 2: 8, 3: 9, 4: 10, 5: 11, 6: 12, 7: 14, 8: 15, 9: 16 }
