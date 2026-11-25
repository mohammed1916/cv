// Count each value once, then for every distinct value look for its partner value + k (or a repeat when k = 0).
export const phases = [
  { id: 'init', label: 'Start', description: 'Read nums and k. A negative k can never match, so the answer is 0.' },
  { id: 'count', label: 'Count values', description: 'Build a frequency table, so each distinct value is handled once.' },
  { id: 'check', label: 'Check value', description: 'Take the next distinct value and look for its partner.' },
  { id: 'found', label: 'Pair found', description: 'The partner exists, so this distinct pair counts once.' },
  { id: 'done', label: 'Complete', description: 'Return the number of unique k-diff pairs.' },
]

// Official-style constraints: 1 <= nums.length <= 10^4, -10^7 <= nums[i] <= 10^7, 0 <= k <= 10^7 (not yet verified against the live page).
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums":[3,1,4,1,5],"k":2}.')
  }
  if (!data || !Array.isArray(data.nums) || !Number.isInteger(data.k)) throw new Error('Provide "nums" (an array) and an integer "k".')
  if (data.nums.length < 1 || data.nums.length > 10000) throw new Error('nums must have between 1 and 10000 values.')
  if (!data.nums.every(value => Number.isInteger(value) && Math.abs(value) <= 10000000)) throw new Error('Each value must be an integer from -10000000 to 10000000.')
  if (data.k < 0 || data.k > 10000000) throw new Error('k must be an integer from 0 to 10000000.')
  return { nums: data.nums, k: data.k }
}

export function buildTrace({ nums, k }) {
  const frames = []
  const counts = new Map()
  const checked = []
  const pairs = []
  const snapshot = () => [...counts.entries()]
  const push = fields => frames.push({
    nums,
    k,
    counts: snapshot(),
    checked: [...checked],
    pairs: pairs.map(pair => [...pair]),
    found: pairs.length,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, value: null, target: null, message: k < 0
    ? `k = ${k} is negative, so no pair can have a difference of ${k}.`
    : `Find unique pairs whose values differ by exactly ${k}.` })

  if (k < 0) {
    push({ phase: 'done', activeLine: 2, value: null, target: null, message: 'Done. 0 pairs.' })
    return { input: { nums, k }, result: 0, frames }
  }

  for (const value of nums) counts.set(value, (counts.get(value) ?? 0) + 1)
  push({ phase: 'count', activeLine: 3, value: null, target: null, message: `Counted ${counts.size} distinct values.` })

  for (const [value, count] of [...counts.entries()]) {
    if (k === 0) {
      push({ phase: 'check', activeLine: 6, value, target: value, message: `Check ${value}: it appears ${count} time${count === 1 ? '' : 's'}.` })
      if (count >= 2) {
        pairs.push([value, value])
        push({ phase: 'found', activeLine: 7, value, target: value, message: `${value} appears more than once, so (${value}, ${value}) is a pair.` })
      }
    } else {
      const target = value + k
      push({ phase: 'check', activeLine: 8, value, target, message: `Check ${value}: look for ${target}.` })
      if (counts.has(target)) {
        pairs.push([value, target])
        push({ phase: 'found', activeLine: 8, value, target, message: `${target} exists, so (${value}, ${target}) is a pair.` })
      }
    }
    checked.push(value)
  }

  const result = pairs.length
  push({ phase: 'done', activeLine: 9, value: null, target: null, message: `Done. ${result} unique pair${result === 1 ? '' : 's'}.` })
  return { input: { nums, k }, result, frames }
}

export const code = [
  'FUNCTION countKDiffPairs(nums, k)',
  '  IF k < 0 THEN RETURN 0',
  '  count ← frequency of each value in nums',
  '  pairs ← 0',
  '  FOR EACH distinct value v IN count',
  '    IF k = 0 THEN',
  '      IF count[v] ≥ 2 THEN pairs ← pairs + 1',
  '    ELSE IF v + k IS IN count THEN pairs ← pairs + 1',
  '  RETURN pairs',
]

export const python = `def find_pairs(nums, k):
    if k < 0:
        return 0
    count = {}
    for x in nums:
        count[x] = count.get(x, 0) + 1
    pairs = 0
    for v in count:
        if k == 0:
            if count[v] >= 2:
                pairs += 1
        elif v + k in count:
            pairs += 1
    return pairs`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 7, 5: 8, 6: 9, 7: 10, 8: 12, 9: 14 }
