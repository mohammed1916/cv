// Prefix sums with a hash map: when the prefix is P, every earlier prefix equal to P - k
// marks one subarray that ends here and sums to k.
export const phases = [
  { id: 'init', label: 'Start', description: 'Record the empty prefix sum 0 once, so subarrays that start at index 0 can match.' },
  { id: 'add', label: 'Add number', description: 'Extend the running prefix sum with the current number.' },
  { id: 'check', label: 'Count matches', description: 'Look up prefix − k; each earlier occurrence is a subarray ending at this position.' },
  { id: 'store', label: 'Store prefix', description: 'Record the new prefix sum for the positions that follow.' },
  { id: 'done', label: 'Complete', description: 'Return the total number of subarrays whose sum is k.' },
]

// Official constraints (checked against the local reference): 1 to 20000 numbers in [-1000, 1000],
// and k in [-10^7, 10^7].
const LENGTH_LIMIT = 20000
const VALUE_LIMIT = 1000
const K_LIMIT = 10000000
// Visual limit: the step view copies the prefix-sum map into every frame, so it shows at most 200 numbers.
export const VISUAL_ARRAY_LIMIT = 200

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON object such as {"nums":[1,2],"k":3}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.nums)) {
    throw new Error('Input needs a "nums" array and an integer "k".')
  }
  const { nums, k } = data
  if (nums.length < 1 || nums.length > LENGTH_LIMIT) throw new Error(`nums must have between 1 and ${LENGTH_LIMIT} numbers.`)
  if (!nums.every(value => Number.isInteger(value) && value >= -VALUE_LIMIT && value <= VALUE_LIMIT)) {
    throw new Error(`Each nums value must be an integer from -${VALUE_LIMIT} to ${VALUE_LIMIT}.`)
  }
  if (!Number.isInteger(k) || k < -K_LIMIT || k > K_LIMIT) throw new Error(`k must be an integer from -${K_LIMIT} to ${K_LIMIT}.`)
  if (nums.length > VISUAL_ARRAY_LIMIT) throw new Error(`Visual limit: the step view shows at most ${VISUAL_ARRAY_LIMIT} numbers.`)
  return { nums, k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const seen = new Map([[0, 1]])
  let prefix = 0
  let count = 0
  const snap = fields => frames.push({
    ...fields,
    k,
    prefix,
    count,
    seen: [...seen.entries()],
  })

  snap({ phase: 'init', activeLine: 3, index: -1, value: null, need: null, found: 0,
    why: 'We start with the empty prefix, sum 0, recorded once. This lets a subarray that begins at index 0 be counted when its prefix equals k.',
    message: `seen = {0: 1}: the empty prefix sum is recorded once. k = ${k}.` })

  nums.forEach((value, index) => {
    prefix += value
    snap({ phase: 'add', activeLine: 5, index, value, need: null, found: 0,
      why: `We add nums[${index}] = ${value} to the running total. The prefix sum up to this position is now ${prefix}, which is the sum of every number so far.`,
      message: `Add nums[${index}] = ${value}: the prefix sum is now ${prefix}.` })

    const need = prefix - k
    const found = seen.get(need) ?? 0
    count += found
    snap({ phase: 'check', activeLine: 6, index, value, need, found,
      why: `If an earlier prefix equals ${need}, the numbers between it and here sum to ${prefix} − ${need} = ${k}. We look up ${need} and find ${found} earlier occurrence(s), so ${found} subarray(s) end at index ${index}.`,
      message: `Need ${prefix} − ${k} = ${need}: seen ${found} time(s), so count becomes ${count}.` })

    seen.set(prefix, (seen.get(prefix) ?? 0) + 1)
    snap({ phase: 'store', activeLine: 7, index, value, need: null, found: 0,
      why: `We record prefix ${prefix} so that later positions can use it as an earlier prefix. It has now been seen ${seen.get(prefix)} time(s).`,
      message: `Store prefix ${prefix}: now seen ${seen.get(prefix)} time(s).` })
  })

  snap({ phase: 'done', activeLine: 8, index: nums.length, value: null, need: null, found: 0, result: count,
    why: `Every number has been added and counted. The loop has ended, and the total of ${count} is the number of subarrays whose sum is ${k}.`,
    message: `Done: ${count} subarray(s) sum to ${k}.` })
  return { input: { nums, k }, result: count, frames }
}

export const code = [
  'FUNCTION subarraySum(nums, k)',
  '  count ← 0, prefix ← 0',
  '  seen ← {0: 1}',
  '  FOR EACH value IN nums',
  '    prefix ← prefix + value',
  '    count ← count + seen[prefix − k] (0 when missing)',
  '    seen[prefix] ← seen[prefix] + 1',
  '  RETURN count',
]

export const python = `def subarray_sum(nums, k):
    count, prefix = 0, 0
    seen = {0: 1}
    for value in nums:
        prefix += value
        count += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return count`

// Pseudocode and Python have the same eight-line shape.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
