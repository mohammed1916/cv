// Insert Delete GetRandom O(1): an array holds the values, a map holds each value's index.
// Delete swaps the target with the last element, so the array stays dense and getRandom can index it uniformly.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty array and an empty value-to-index map.' },
  { id: 'duplicate', label: 'Already present', description: 'The value is already in the map, so insert changes nothing and returns false.' },
  { id: 'append', label: 'Append', description: 'Record the value index in the map and append the value to the array.' },
  { id: 'absent', label: 'Not present', description: 'The value is not in the map, so delete returns false.' },
  { id: 'swap', label: 'Swap with last', description: 'Move the last element into the deleted slot, update its index, then remove the old last position.' },
  { id: 'random', label: 'Random pick', description: 'Pick an array index uniformly at random and return that value.' },
  { id: 'done', label: 'Done', description: 'All operations have been applied.' },
]

// Official constraints: -2^31 <= val <= 2^31 - 1, at most 2 * 10^5 calls, and getRandom only
// when at least one element is present. Operation names here follow the authored presets: insert, delete, getRandom.
// Visual limit (not an official rule): at most 200 operations.
const VISUAL_MAX_OPS = 200
const INT_MIN = -(2 ** 31)
const INT_MAX = 2 ** 31 - 1

// Small seeded generator so every replay of the same input shows the same picks.
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const DEFAULT_SEED = 380

export function parseInput(text) {
  let parsed
  try { parsed = JSON.parse(String(text ?? '')) } catch { throw new Error('Input must be JSON like {"operations":[{"type":"insert","val":3}]}.') }
  const { operations } = parsed ?? {}
  if (!Array.isArray(operations)) throw new Error('operations must be an array.')
  if (operations.length > 200000) throw new Error('At most 200000 operations are allowed.')
  const present = new Set()
  for (const op of operations) {
    if (op?.type === 'insert' || op?.type === 'delete') {
      if (!Number.isInteger(op.val) || op.val < INT_MIN || op.val > INT_MAX) throw new Error('insert and delete need an integer val in the 32-bit range.')
      if (op.type === 'insert') present.add(op.val)
      else present.delete(op.val)
    } else if (op?.type === 'getRandom') {
      if (present.size === 0) throw new Error('getRandom needs at least one element present (official constraint).')
    } else {
      throw new Error('Each operation type must be insert, delete or getRandom.')
    }
  }
  if (operations.length > VISUAL_MAX_OPS) throw new Error(`Visual limit: this visualizer traces up to ${VISUAL_MAX_OPS} operations. The solver itself accepts the full range.`)
  return { operations: operations.map(op => ({ ...op })) }
}

// getRandom is checked against a pre-computed draw: the solver takes a random source so tests can script it.
export function buildTrace({ operations }, seed = DEFAULT_SEED) {
  const random = mulberry32(seed)
  const array = []
  const indexOf = new Map()
  const frames = []
  const results = []
  const snap = fields => frames.push({ ...fields, array: [...array], indexOf: [...indexOf.entries()] })

  snap({ phase: 'init', op: null, opIndex: -1, activeLine: 2, result: null, message: 'Create an empty array and an empty value-to-index map.',
  why: 'The array will hold the values so getRandom can pick any position uniformly, and the map will record where each value sits. Both start empty.' })

  operations.forEach((op, opIndex) => {
    if (op.type === 'insert') {
      if (indexOf.has(op.val)) {
        results.push(false)
        snap({ phase: 'duplicate', op, opIndex, activeLine: 4, result: false, message: `insert(${op.val}): already present, return false.`,
    why: `${op.val} is already a key in the map, so the set cannot hold it twice. The function returns false here and the array is left unchanged.` })
        return
      }
      indexOf.set(op.val, array.length)
      snap({ phase: 'append', op, opIndex, activeLine: 5, result: null, message: `insert(${op.val}): record index ${array.length} in the map.`,
      why: `The new value will sit at the end of the array, at index ${array.length}. Recording that index now lets a later delete find it in one lookup.` })
      array.push(op.val)
      results.push(true)
      snap({ phase: 'append', op, opIndex, activeLine: 5, result: true, message: `Append ${op.val} at index ${array.length - 1}, return true.`,
      why: `${op.val} is now stored at index ${array.length - 1}, matching the map entry. The set has grown, so the function returns true.` })
    } else if (op.type === 'delete') {
      if (!indexOf.has(op.val)) {
        results.push(false)
        snap({ phase: 'absent', op, opIndex, activeLine: 7, result: false, message: `delete(${op.val}): not present, return false.`,
      why: `${op.val} is not a key in the map, so there is nothing to remove. The function returns false and stops early.` })
        return
      }
      const index = indexOf.get(op.val)
      const last = array[array.length - 1]
      snap({ phase: 'swap', op, opIndex, activeLine: 8, result: null, swapIndex: index, lastVal: last, message: `delete(${op.val}): the last element is ${last}.`,
      compare: { left: { label: 'slot', value: index }, right: { label: 'last index', value: array.length - 1 }, op: index === array.length - 1 ? '=' : '<', verdict: index === array.length - 1 ? 'The value is already last, so no swap is needed.' : 'The value is not last, so the last element must move into its slot.' },
      why: `${op.val} sits at index ${index}, and the last element ${last} will fill that slot so the array stays gap-free.` })
      array[index] = last
      indexOf.set(last, index)
      snap({ phase: 'swap', op, opIndex, activeLine: 9, result: null, swapIndex: index, lastVal: last, message: `Overwrite slot ${index} with ${last} and update its index.`,
      why: `Writing ${last} into slot ${index} overwrites ${op.val}. The map entry for ${last} now points to ${index}, so later lookups stay correct.` })
      array.pop()
      indexOf.delete(op.val)
      results.push(true)
      snap({ phase: 'swap', op, opIndex, activeLine: 10, result: true, swapIndex: null, lastVal: null, message: `Remove the old last slot and the map entry for ${op.val}, return true.`,
      why: `The old last slot is a duplicate copy now, so it is removed from the array, and ${op.val} is removed from the map. Delete is finished and returns true.` })
    } else {
      const pick = Math.floor(random() * array.length)
      const value = array[pick]
      results.push(value)
      snap({ phase: 'random', op, opIndex, activeLine: 12, result: value, pickIndex: pick, message: `getRandom: index ${pick} of ${array.length}, value ${value}.`,
      compare: { left: { label: 'pick', value: pick }, right: { label: 'length', value: array.length }, op: '<', verdict: 'The index is below the length, so it names a real element.' },
      why: `A random index from 0 to ${array.length - 1} is drawn. Every element has the same chance, so the value at ${pick} is uniformly random.` })
    }
  })

  snap({ phase: 'done', op: null, opIndex: operations.length, activeLine: 1, result: null, message: 'All operations applied.',
  why: `The loop stops after all ${operations.length} operations. The results array holds each answer in order.` })
  return { input: { operations }, result: results, frames }
}

export const code = [
  'CLASS RandomizedSet',
  '  array ← empty list; indexOf ← empty map',
  'FUNCTION insert(val)',
  '  IF val IN indexOf THEN RETURN false',
  '  indexOf[val] ← length(array); APPEND val TO array; RETURN true',
  'FUNCTION delete(val)',
  '  IF val NOT IN indexOf THEN RETURN false',
  '  index ← indexOf[val]; last ← last element of array',
  '  array[index] ← last; indexOf[last] ← index',
  '  REMOVE last element FROM array; REMOVE indexOf[val]; RETURN true',
  'FUNCTION getRandom()',
  '  RETURN array[random index in 0 .. length − 1]',
]

export const python = `import random

class RandomizedSet:
    def __init__(self):
        self.array = []
        self.index_of = {}
    def insert(self, val):
        if val in self.index_of:
            return False
        self.index_of[val] = len(self.array)
        self.array.append(val)
        return True
    def delete(self, val):
        if val not in self.index_of:
            return False
        index = self.index_of[val]
        last = self.array[-1]
        self.array[index] = last
        self.index_of[last] = index
        self.array.pop()
        del self.index_of[val]
        return True
    def getRandom(self):
        return self.array[random.randrange(len(self.array))]`

// Pseudocode line -> Python line (Python has an import line and a blank line first).
export const pythonLineMap = { 1: 3, 2: 5, 3: 7, 4: 8, 5: 10, 6: 13, 7: 14, 8: 16, 9: 18, 10: 20, 11: 23, 12: 24 }
