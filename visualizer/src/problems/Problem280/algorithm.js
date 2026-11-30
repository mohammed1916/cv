// Wiggle Sort: rearrange so that nums[0] <= nums[1] >= nums[2] <= nums[3] ...
// One pass: at each index, check the pair (index-1, index) and swap it when it breaks the rule.

// Visual limit (not a solver limit): each frame stores a full copy of the array, so the
// workspace draws at most this many values. The Python solution has no such limit.
export const VISUAL_LIMIT = 200

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the array. The target pattern is nums[0] ≤ nums[1] ≥ nums[2] ≤ …' },
  { id: 'compare', label: 'Check pair', description: 'Decide which relation the pair (index-1, index) must follow, then test it.' },
  { id: 'swap', label: 'Swap pair', description: 'The pair breaks its rule, so swap the two values. Earlier pairs stay valid.' },
  { id: 'done', label: 'Complete', description: 'Every adjacent pair follows its rule.' },
]

// Accepts a JSON array of integers, for example [9, 2, 7].
export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, for example [9, 2, 7].')
  }
  if (!Array.isArray(nums)) throw new Error('The input must be a JSON array.')
  if (nums.length < 1) throw new Error('The array needs at least one value.')
  if (nums.length > VISUAL_LIMIT) throw new Error(`The workspace draws up to ${VISUAL_LIMIT} values. The Python solution has no such limit.`)
  if (!nums.every(value => Number.isInteger(value))) throw new Error('Every value must be an integer.')
  return nums
}

export function buildTrace(input) {
  const work = [...input]
  const frames = []
  const push = fields => frames.push({ ...fields, nums: [...work] })

  push({ phase: 'init', activeLine: 1, index: null, wantLarger: null, broken: null,
    why: work.length > 1
      ? `We do this step and repeat it until every index from 1 to ${work.length - 1} has been checked. The pattern is fixed before any check: even positions are valleys and odd positions are peaks, so nums[0] ≤ nums[1] ≥ nums[2] ≤ …`
      : 'We do this step and repeat it until every index has been checked. With one value there is no pair, so nothing needs to change.',
    message: `Start with ${work.length} value(s). Pattern: nums[0] ≤ nums[1] ≥ nums[2] ≤ …` })

  for (let index = 1; index < work.length; index++) {
    const wantLarger = index % 2 === 1
    push({ phase: 'compare', activeLine: 3, index, wantLarger, broken: null,
      why: `Position ${index} is ${wantLarger ? 'odd' : 'even'}, so the pattern asks for nums[${index}] ${wantLarger ? '≥' : '≤'} nums[${index - 1}]. The pair (${index - 1}, ${index}) is checked against that rule.`,
      message: `Index ${index} is ${wantLarger ? `odd, so nums[${index}] must be ≥ nums[${index - 1}]` : `even, so nums[${index}] must be ≤ nums[${index - 1}]`}.` })
    const broken = wantLarger ? work[index] < work[index - 1] : work[index] > work[index - 1]
    push({ phase: 'compare', activeLine: 4, index, wantLarger, broken,
      why: broken
        ? `The values are ${work[index - 1]} at ${index - 1} and ${work[index]} at ${index}. The rule needs nums[${index}] ${wantLarger ? '≥' : '≤'} nums[${index - 1}], which fails, so this pair must change.`
        : `The values are ${work[index - 1]} at ${index - 1} and ${work[index]} at ${index}. The rule holds, so this pair is left alone.`,
      compare: { left: { label: `nums[${index}]`, value: work[index] }, right: { label: `nums[${index - 1}]`, value: work[index - 1] }, op: wantLarger ? '>=' : '<=',
        verdict: broken ? 'The rule is not met, so this pair must swap.' : 'The rule is met, so this pair stays.' },
      message: broken ? `${work[index - 1]}, ${work[index]} breaks the rule.` : `${work[index - 1]}, ${work[index]} already follows the rule.` })
    if (broken) {
      ;[work[index - 1], work[index]] = [work[index], work[index - 1]]
      push({ phase: 'swap', activeLine: 5, index, wantLarger, broken,
        why: `The two values trade places, so nums[${index - 1}] = ${work[index - 1]} and nums[${index}] = ${work[index]}. This pair now follows its rule, and the value that moved to ${index - 1} also fits the pair before it.`,
        message: `Swap positions ${index - 1} and ${index}: now ${work[index - 1]}, ${work[index]}.` })
    }
  }

  push({ phase: 'done', activeLine: 6, index: null, wantLarger: null, broken: null,
    why: work.length > 1
      ? `The loop stops here because every index from 1 to ${work.length - 1} has been checked. Every adjacent pair now follows its rule, so the array is returned.`
      : 'The loop stops here because there are no pairs to check. The single value is returned.',
    message: `Wiggle order: [${work.join(', ')}].` })
  return { input: [...input], result: [...work], frames }
}

export const code = [
  'FUNCTION wiggleSort(nums)',
  '  FOR index ← 1 TO length(nums) − 1',
  '    wantLarger ← index is odd',
  '    IF pair (index−1, index) breaks its rule THEN',
  '      SWAP nums[index−1] and nums[index]',
  '  RETURN nums',
]

export const python = `def wiggle_sort(nums):
    for index in range(1, len(nums)):
        want_larger = index % 2 == 1
        if (want_larger and nums[index] < nums[index - 1]) or (not want_larger and nums[index] > nums[index - 1]):
            nums[index - 1], nums[index] = nums[index], nums[index - 1]
    return nums`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
