// One pass with a hash map: each value asks whether its complement was already seen.

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty map from each value already seen to its index.' },
  { id: 'loop', label: 'Next element', description: 'The loop reads the element at index i.' },
  { id: 'calc', label: 'Compute complement', description: 'The complement is target minus the current value.' },
  { id: 'check', label: 'Check map', description: 'Look the complement up in the map of earlier values.' },
  { id: 'found', label: 'Pair found', description: 'The stored earlier index and the current index form the answer.' },
  { id: 'store', label: 'Store value', description: 'Record the current value and its index for later elements.' },
  { id: 'done', label: 'Complete', description: 'Return the pair, or report that no pair reaches the target.' },
]

// Input shape: {"nums": [...], "target": n}. Limits: 2 to 20 integers in -1000..1000 (visual limit: the
// drawing is kept small); the target is an integer in -2000..2000.
export const VISUAL_MAX_LENGTH = 20

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"nums": [2, 7, 11], "target": 9}.')
  const { nums, target } = input
  if (!Array.isArray(nums) || nums.length < 2 || nums.length > VISUAL_MAX_LENGTH || !nums.every(v => Number.isInteger(v) && Math.abs(v) <= 1000)) {
    throw new Error(`nums is a list of 2 to ${VISUAL_MAX_LENGTH} integers from -1000 to 1000 (the drawing limit is ${VISUAL_MAX_LENGTH} entries).`)
  }
  if (!Number.isInteger(target) || Math.abs(target) > 2000) throw new Error('target is an integer from -2000 to 2000.')
  return { nums, target }
}

const L = { start: 2, loop: 3, calc: 4, check: 5, found: 6, store: 7, done: 8 }

export function buildTrace({ nums, target }) {
  const seen = new Map()
  const snap = (current, need, pair) => ({
    current, need, pair,
    seen: [...seen].map(([value, index]) => ({ value, index })),
  })
  const frames = [{
    phase: 'start', why: 'An empty map is needed first so each earlier value can be looked up later.', activeLine: L.start, snapshot: snap(null, null, null),
    message: `Target ${target}. Scan left to right; each value asks whether an earlier value completes it.`,
  }]
  let result = null
  for (let i = 0; i < nums.length; i++) {
    frames.push({ phase: 'loop', why: `Index ${i} holds ${nums[i]}, the next value to pair with the values before it.`, activeLine: L.loop, snapshot: snap(i, null, null), message: `Check element nums[${i}] = ${nums[i]}.` })
    const need = target - nums[i]
    frames.push({ phase: 'calc', why: `The partner of ${nums[i]} must be ${need}, because ${target} minus ${nums[i]} is ${need}.`, activeLine: L.calc, snapshot: snap(i, need, null), message: `Complement = target (${target}) − ${nums[i]} = ${need}.` })
    const hit = seen.has(need)
    frames.push({
      phase: 'check', activeLine: L.check, snapshot: snap(i, need, null),
      why: hit ? `${need} was seen at index ${seen.get(need)}, so a pair exists.` : `${need} has not been seen yet, so keep scanning.`,
      compare: { left: { label: `Complement ${need} seen earlier?`, value: hit ? 'yes' : 'no' }, right: { label: 'Needed for a pair', value: 'yes' }, op: '=', verdict: hit ? 'Seen earlier, so a pair exists.' : 'Not seen, so keep scanning.' },
      message: hit ? `${need} is stored at index ${seen.get(need)}.` : `${need} has not appeared yet.`,
    })
    if (hit) {
      result = [seen.get(need), i]
      frames.push({
        phase: 'found', why: `Index ${result[0]} holds ${nums[result[0]]} and index ${i} holds ${nums[i]}, which sum to ${target}.`, activeLine: L.found, snapshot: snap(i, need, result),
        message: `Indices ${result[0]} and ${i} sum to ${target}, so the pair is returned.`,
      })
      break
    }
    seen.set(nums[i], i)
    frames.push({ phase: 'store', why: `${nums[i]} is saved at index ${i}, so a later element can use it as a partner.`, activeLine: L.store, snapshot: snap(i, need, null), message: `Store ${nums[i]} at index ${i} for the elements that follow.` })
  }
  frames.push({
    phase: 'done', why: result ? `Indices ${result[0]} and ${result[1]} are returned, since their values sum to ${target}.` : 'No earlier value completed any element, so no pair is returned.', activeLine: L.done, snapshot: snap(null, null, result),
    message: result ? `Return [${result.join(', ')}].` : 'No pair reaches the target, so the answer is none.',
  })
  return { input: { nums, target }, result, frames }
}

export const code = [
  'FUNCTION two_sum(nums, target)',              // 1
  '  seen ← empty map from value to index',      // 2
  '  FOR i ← 0 TO length(nums) − 1',              // 3
  '    needed ← target − nums[i]',                // 4
  '    IF needed is a key of seen THEN',          // 5
  '      RETURN [seen[needed], i]',               // 6
  '    seen[nums[i]] ← i',                        // 7
  '  RETURN none',                                // 8
]

export const python = `def two_sum(nums, target):
    seen = {}
    for i, value in enumerate(nums):
        needed = target - value
        if needed in seen:
            return [seen[needed], i]
        seen[value] = i
    return None`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
