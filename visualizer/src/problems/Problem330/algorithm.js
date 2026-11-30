// Greedy patching. `miss` is the smallest value not yet covered, so every value in [1, miss - 1] is reachable.
// A sorted number that is no larger than `miss` extends the covered prefix. Otherwise `miss` itself is added as a patch,
// which doubles the covered prefix.

export const phases = [
  { id: 'init', label: 'Start', description: 'miss = 1 is the smallest uncovered value; nothing is covered yet.' },
  { id: 'consume', label: 'Use a number', description: 'nums[i] is no larger than miss, so adding it extends coverage to miss + nums[i] - 1.' },
  { id: 'patch', label: 'Add a patch', description: 'No remaining number fits under miss, so add miss itself; the covered prefix doubles.' },
  { id: 'done', label: 'Complete', description: 'The covered prefix reaches n; return the number of patches.' },
]

// Official constraints (checked against the local statement copy): 1 <= nums.length <= 1000,
// 1 <= nums[i] <= 10^4 with nums sorted ascending, and 1 <= n <= 2^31 - 1.
const FORMAT = 'Use { "nums": [1, 3], "n": 6 }.'

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error(FORMAT)
  }
  if (!data || typeof data !== 'object' || !Array.isArray(data.nums) || !Number.isInteger(data.n)) throw new Error(FORMAT)
  const { nums, n } = data
  if (nums.length < 1 || nums.length > 1000) throw new Error('nums must have between 1 and 1000 values.')
  if (!nums.every((value) => Number.isInteger(value) && value >= 1 && value <= 10000)) {
    throw new Error('Each nums value must be an integer from 1 to 10000.')
  }
  if (nums.some((value, index) => index > 0 && value < nums[index - 1])) throw new Error('nums must be sorted in ascending order.')
  if (n < 1 || n > 2 ** 31 - 1) throw new Error('n must be an integer from 1 to 2^31 - 1.')
  return { nums: [...nums], n }
}

export function buildTrace(input) {
  const { nums, n } = input
  const frames = []
  let miss = 1
  let index = 0
  let patches = 0
  const patchValues = []
  const push = fields => frames.push({
    miss,
    index,
    patches,
    covered: miss - 1,
    patchValues: [...patchValues],
    why: null,
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, value: null,
    why: `We do this step and repeat it until miss passes n. Here miss = 1 because nothing is covered yet, so every value from 1 to ${n} still has to become reachable.`,
    message: `miss = 1: nothing is covered yet. Every value through ${n} must become reachable.` })
  while (miss <= n) {
    if (index < nums.length && nums[index] <= miss) {
      const value = nums[index]
      const before = miss
      miss += value
      index += 1
      push({ phase: 'consume', activeLine: 5, value,
        why: `The next sorted number ${value} is at most miss = ${before}, so it can join the covered run without a patch. Coverage grows to [1, ${miss - 1}].`,
        compare: { left: { label: 'Next number', value }, right: { label: 'miss', value: before }, op: '<=', verdict: 'Fits under miss, so use it.' },
        message: `Use ${value}: it is at most miss. Coverage grows to [1, ${miss - 1}].` })
    } else {
      const patch = miss
      const waiting = index < nums.length
      patches += 1
      miss += patch
      patchValues.push(patch)
      push({ phase: 'patch', activeLine: 7, value: patch,
        why: waiting
          ? `The next number ${nums[index]} is larger than miss = ${patch}, so it cannot cover ${patch}. Patch ${patch} instead, which doubles coverage to [1, ${miss - 1}].`
          : `No numbers are left, so ${patch} must be added as a patch. It doubles coverage to [1, ${miss - 1}].`,
        compare: waiting ? { left: { label: 'Next number', value: nums[index] }, right: { label: 'miss', value: patch }, op: '>', verdict: 'Too large to fill the gap, so add a patch.' } : null,
        message: `No available number fits under ${patch}. Patch ${patch}; coverage doubles to [1, ${miss - 1}].` })
    }
  }
  push({ phase: 'done', activeLine: 8, value: null,
    why: `The loop stops here because miss = ${miss} is greater than n = ${n}, so every value through ${n} is reachable. Patches added: ${patches}.`,
    compare: { left: { label: 'miss', value: miss }, right: { label: 'n', value: n }, op: '>', verdict: 'Past n, so no more patches are needed.' },
    message: `${patches} patch${patches === 1 ? '' : 'es'} make every value through ${n} reachable.` })
  return { input, result: patches, frames }
}

export const code = [
  'FUNCTION minPatches(nums, n)',
  '  miss ← 1; i ← 0; patches ← 0',
  '  WHILE miss ≤ n',
  '    IF i < length(nums) AND nums[i] ≤ miss THEN',
  '      miss ← miss + nums[i]; i ← i + 1',
  '    ELSE',
  '      patches ← patches + 1; miss ← miss + miss',
  '  RETURN patches',
]

export const python = `def min_patches(nums, n):
    miss, i, patches = 1, 0, 0
    while miss <= n:
        if i < len(nums) and nums[i] <= miss:
            miss += nums[i]
            i += 1
        else:
            patches += 1
            miss += miss
    return patches`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10 }
