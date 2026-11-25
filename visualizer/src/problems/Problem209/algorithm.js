// Sliding window: grow the window on the right, shrink it on the left while its sum still reaches target.
// Requires positive integers so that the window sum only changes monotonically with the window ends.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty window: left = 0, total = 0, best = infinity.' },
  { id: 'expand', label: 'Expand right', description: 'Add nums[right] to the window sum.' },
  { id: 'record', label: 'Record', description: 'The sum reaches target, so the window is a candidate. Keep it if it is shorter than best.' },
  { id: 'shrink', label: 'Shrink left', description: 'Remove nums[left] from the sum and move left one step right.' },
  { id: 'done', label: 'Complete', description: 'Return best, or 0 when no window reaches target.' },
]

// Visual limit (not an official constraint): the trace stores a full snapshot per frame, so the scene caps the length.
export const MAX_NUMBERS = 40

// Input form: "target, [n1, n2, ...]". Target and every number must be positive integers.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  const comma = raw.indexOf(',')
  if (comma < 0) throw new Error('Use the form: target, [numbers], for example 7, [2,3,1,2].')
  const targetText = raw.slice(0, comma).trim()
  const numberText = raw.slice(comma + 1).replace(/[[\]]/g, ' ').trim()
  if (!/^\d+$/.test(targetText) || Number(targetText) < 1) throw new Error('target must be a positive integer.')
  const parts = numberText.split(/[\s,]+/).filter(part => part.length > 0)
  if (parts.length === 0) throw new Error('Provide at least one number.')
  if (parts.length > MAX_NUMBERS) throw new Error(`The visual supports at most ${MAX_NUMBERS} numbers.`)
  const nums = parts.map(part => {
    if (!/^\d+$/.test(part) || Number(part) < 1) throw new Error(`"${part}" is not a positive integer.`)
    return Number(part)
  })
  return { target: Number(targetText), nums }
}

export function buildTrace({ target, nums }) {
  const frames = []
  let left = 0
  let total = 0
  let best = Infinity
  let bestWindow = null

  // Every frame copies the state it needs, so seeking backwards never depends on later frames.
  const frame = (phase, activeLine, message, right) => frames.push({
    phase,
    activeLine,
    message,
    nums: [...nums],
    target,
    left,
    right,
    total,
    best: best === Infinity ? null : best,
    bestWindow: bestWindow ? { ...bestWindow } : null,
  })

  frame('init', 2, `Empty window, target = ${target}. left = 0, total = 0, best = ∞.`, -1)

  for (let right = 0; right < nums.length; right++) {
    total += nums[right]
    frame('expand', 4, `Expand right to index ${right}: total += ${nums[right]} → ${total}.`, right)

    while (total >= target) {
      const length = right - left + 1
      const improved = length < best
      if (improved) {
        best = length
        bestWindow = { left, right }
      }
      frame('record', 6, improved
        ? `total ${total} ≥ ${target}. New best length ${length} for window [${left}..${right}].`
        : `total ${total} ≥ ${target}, but length ${length} is not shorter than best ${best}.`, right)

      const removed = nums[left]
      total -= removed
      left += 1
      frame('shrink', 7, `Remove ${removed} from the left → total ${total}, left = ${left}.`, right)
    }
  }

  const result = best === Infinity ? 0 : best
  frame('done', 9, result === 0
    ? `No window reaches ${target}, so the answer is 0.`
    : `Shortest window with sum ≥ ${target} has length ${result}.`, nums.length - 1)

  return { input: { target, nums: [...nums] }, result, frames }
}

export const code = [
  'FUNCTION minSubArrayLen(target, nums)',
  '  left ← 0; total ← 0; best ← ∞',
  '  FOR right FROM 0 TO length(nums) - 1',
  '    total ← total + nums[right]',
  '    WHILE total ≥ target',
  '      best ← min(best, right - left + 1)',
  '      total ← total - nums[left]',
  '      left ← left + 1',
  '  RETURN 0 IF best = ∞ ELSE best',
]

export const python = `def min_sub_array_len(target, nums):
    left = 0
    total = 0
    best = float('inf')
    for right in range(len(nums)):
        total += nums[right]
        while total >= target:
            best = min(best, right - left + 1)
            total -= nums[left]
            left += 1
    return 0 if best == float('inf') else best`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 10, 9: 11 }
