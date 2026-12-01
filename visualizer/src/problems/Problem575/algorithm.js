// Alice may eat n/2 candies. She can eat at most one candy of each type she wants, so the best
// she can do is min(number of distinct types, n/2). The scan records each type once in a set.

export const phases = [
  { id: 'setup', label: 'Setup', description: 'Read n and compute the cap n/2 on how many candies Alice may eat.' },
  { id: 'scan', label: 'Read candy', description: 'Look at the next candy in the array.' },
  { id: 'new_type', label: 'New type', description: 'This type is not in the set yet, so add it.' },
  { id: 'repeat_type', label: 'Repeat type', description: 'This type is already in the set, so the set does not change.' },
  { id: 'result', label: 'Result', description: 'The answer is the smaller of the distinct count and the cap.' },
]

// Official constraints: n is even, 2 <= n <= 10^4, and each type is an integer in [-10^5, 10^5].
// The visual trace is capped at VISUAL_LIMIT candies because each frame copies the set of types.
export const VISUAL_LIMIT = 200

export function parseInput(text) {
  let candies
  try {
    candies = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of candy types, for example [1, 1, 2, 2].')
  }
  if (!Array.isArray(candies)) throw new Error('Input must be a JSON array.')
  if (candies.length < 2 || candies.length > 10000) throw new Error('The array must have between 2 and 10000 candies.')
  if (candies.length % 2 !== 0) throw new Error('The number of candies must be even.')
  if (!candies.every(value => Number.isInteger(value) && Math.abs(value) <= 100000)) {
    throw new Error('Each candy type must be an integer from -100000 to 100000.')
  }
  if (candies.length > VISUAL_LIMIT) throw new Error(`Visual limit: the trace shows at most ${VISUAL_LIMIT} candies.`)
  return candies
}

export function buildTrace(candies) {
  const n = candies.length
  const half = n / 2
  const frames = []
  const seen = new Set()
  const push = fields => frames.push({ n, half, types: [...seen], why: null, compare: null, ...fields })

  push({ phase: 'setup', index: null, candy: null, isNew: null, result: null, activeLine: 2,
    why: `We repeat one step for every candy: record its type once, then cap the count at half. Here n = ${n}, so Alice may eat at most ${half} candies, and the set of seen types is still empty.`,
    message: `n = ${n}, so Alice may eat at most ${half} candies.` })

  candies.forEach((candy, index) => {
    push({ phase: 'scan', index, candy, isNew: null, result: null, activeLine: 4,
      why: `Candy ${index} has type ${candy}. We only need to know whether this type is already in the set, so the candy's position does not matter.`,
      message: `Read candy ${index}: type ${candy}.` })
    const isNew = !seen.has(candy)
    if (isNew) seen.add(candy)
    push({ phase: isNew ? 'new_type' : 'repeat_type', index, candy, isNew, result: null, activeLine: 5,
      compare: { left: { label: 'Types seen so far', value: seen.size }, right: { label: 'Allowed', value: half }, op: seen.size <= half ? '<=' : '>', verdict: seen.size <= half ? 'Still within the cap, so the count can grow.' : 'Above the cap, so the answer will be the cap.' },
      why: isNew
        ? `Type ${candy} is not in the set, so the set grows to ${seen.size} distinct type(s).`
        : `Type ${candy} is already in the set, so adding it again changes nothing. The count stays at ${seen.size}.`,
      message: isNew
        ? `Type ${candy} is new. Distinct types so far: ${seen.size}.`
        : `Type ${candy} is already in the set. Distinct types stay at ${seen.size}.` })
  })

  const result = Math.min(seen.size, half)
  push({ phase: 'result', index: null, candy: null, isNew: null, result, activeLine: 6,
    why: `The loop stops here because all ${n} candies have been read. The answer is the smaller of ${seen.size} distinct types and ${half} allowed, which is ${result}.`,
    compare: { left: { label: 'Distinct types', value: seen.size }, right: { label: 'Allowed', value: half }, op: seen.size <= half ? '<=' : '>', verdict: seen.size <= half ? 'Every distinct type fits, so the answer is the distinct count.' : 'Too many types, so the answer is capped at half.' },
    message: `min(${seen.size} distinct types, ${half} allowed) = ${result}.` })

  return { input: candies, result, frames }
}

export const code = [
  'FUNCTION distributeCandies(candyType)',
  '  half ← length(candyType) / 2',
  '  types ← empty set',
  '  FOR EACH candy IN candyType',
  '    ADD candy TO types (a set keeps one copy of each type)',
  '  RETURN MIN(size(types), half)',
]

export const python = `def distribute_candies(candy_type):
    half = len(candy_type) // 2
    types = set()
    for candy in candy_type:
        types.add(candy)
    return min(len(types), half)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
