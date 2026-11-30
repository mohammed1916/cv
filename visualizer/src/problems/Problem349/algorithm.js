// Put nums1 into a hash set, then scan nums2 and keep each value that the set contains.
// A set keeps the result free of duplicates, so repeated matches are recorded once.

export const phases = [
  { id: 'init', label: 'Start', description: 'Store every value of nums1 in a hash set and start an empty result set.' },
  { id: 'scan', label: 'Scan', description: 'Read the next value of nums2 and test it against the set.' },
  { id: 'hit', label: 'Match', description: 'The value is in the set. Add it to the result; a repeat changes nothing.' },
  { id: 'miss', label: 'No match', description: 'The value is not in nums1, so skip it.' },
  { id: 'done', label: 'Complete', description: 'Return the result as a list.' },
]

// Official constraints (verified against the local statement cache): 1 <= nums1.length, nums2.length <= 1000
// and 0 <= value <= 1000. The preset with an empty nums1 is kept as a boundary example.
// VISUAL LIMIT (not an official rule): at most 16 values per array are drawn.
export const VISUAL_MAX_LENGTH = 16

export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as {"nums1": [1, 2, 2], "nums2": [2, 3]}.')
  }
  if (!parsed || !Array.isArray(parsed.nums1) || !Array.isArray(parsed.nums2)) {
    throw new Error('"nums1" and "nums2" must both be arrays.')
  }
  const ok = v => Number.isInteger(v) && v >= 0 && v <= 1000
  if (!parsed.nums1.every(ok) || !parsed.nums2.every(ok)) throw new Error('Values must be integers from 0 to 1000.')
  if (parsed.nums1.length > VISUAL_MAX_LENGTH || parsed.nums2.length > VISUAL_MAX_LENGTH) {
    throw new Error(`Visual limit: this diagram draws at most ${VISUAL_MAX_LENGTH} values per array.`)
  }
  return { nums1: [...parsed.nums1], nums2: [...parsed.nums2] }
}

export function buildTrace({ nums1, nums2 }) {
  const frames = []
  const seen = new Set(nums1)
  const result = new Set()

  const snapshot = (fields) => ({
    nums1, nums2, seen: [...seen], result: [...result], index: -1, value: null, matched: false, ...fields,
  })

  frames.push(snapshot({ phase: 'init', activeLine: 2, why: `We put every value of nums1 into a set. A set answers whether a value is present in one step, so nums2 does not need a rescan. The set holds ${seen.size} distinct values.`, compare: null, message: `Store ${seen.size} distinct values of nums1 in a set.` }))

  nums2.forEach((value, index) => {
    frames.push(snapshot({ phase: 'scan', activeLine: 4, why: `We read nums2[${index}] = ${value}. Next we test whether this value is in the set of nums1 values.`, compare: null, index, value, message: `Read nums2[${index}] = ${value}.` }))
    if (seen.has(value)) {
      const isNew = !result.has(value)
      result.add(value)
      frames.push(snapshot({ phase: 'hit', activeLine: 5, why: isNew ? `${value} is in the set of nums1, and the result does not have it yet, so it joins the result.` : `${value} is in the set, but the result already has it. Adding it again changes nothing, so the result stays free of duplicates.`, compare: null, index, value, matched: true,
        message: isNew ? `${value} is in nums1: add it to the result.` : `${value} is in nums1, but the result already has it.` }))
    } else {
      frames.push(snapshot({ phase: 'miss', activeLine: 5, why: `${value} is not in the set of nums1, so it cannot be in the intersection. We skip it and move on.`, compare: null, index, value,
        message: `${value} is not in nums1: skip it.` }))
    }
  })

  const output = [...result]
  frames.push(snapshot({ phase: 'done', activeLine: 6, why: `The loop stops here because every value of nums2 has been checked. The result holds ${output.length} distinct value${output.length === 1 ? '' : 's'}, and the function returns it.`, compare: null, message: `Result: [${output.join(', ')}].` }))
  return { input: { nums1, nums2 }, result: output, frames }
}

export const code = [
  'FUNCTION intersection(nums1, nums2)',
  '  seen ← set of values in nums1',
  '  result ← empty set',
  '  FOR EACH value IN nums2',
  '    IF value IN seen THEN add value to result',
  '  RETURN list(result)',
]

export const python = `def intersection(nums1, nums2):
    seen = set(nums1)
    result = set()
    for value in nums2:
        if value in seen:
            result.add(value)
    return list(result)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7 }
