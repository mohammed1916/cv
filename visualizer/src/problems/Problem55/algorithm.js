// Greedy reach tracking: keep the farthest index reachable so far, and fail as soon as
// the scan reaches an index beyond that farthest point.

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the farthest reachable index to 0, the start.' },
  { id: 'check', label: 'Check index', description: 'Is the current index still within the reachable range?' },
  { id: 'update', label: 'Extend reach', description: 'From this reachable index, the farthest jump extends the reach.' },
  { id: 'stuck', label: 'Stuck', description: 'This index is beyond every reachable jump, so the last index cannot be reached.' },
  { id: 'done', label: 'Reachable', description: 'Every index was reachable, so the last index can be reached.' },
]

// Visual limit (labelled): the scene shows at most 14 cells. The solver itself has no such limit.
export const VISUAL_LIMIT = 14

export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let values
  try {
    values = JSON.parse(raw)
  } catch {
    throw new Error('Enter a JSON array of non-negative integers, for example [2,3,1,1,4].')
  }
  if (!Array.isArray(values)) throw new Error('nums must be an array.')
  if (values.length === 0) throw new Error('Provide at least one element.')
  if (values.some(value => !Number.isInteger(value) || value < 0)) {
    throw new Error('Every jump length must be a non-negative integer.')
  }
  if (values.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} elements.`)
  return values
}

export function buildTrace(nums) {
  const frames = []
  const n = nums.length
  let maxReach = 0
  const push = fields => frames.push({ i: -1, maxReach, candidate: null, result: null, compare: null, why: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'The start index is always reachable, so the reach begins there.', message: 'Set maxReach = 0: index 0 is where we start.' })

  for (let i = 0; i < n; i++) {
    const reachable = i <= maxReach
    push({
      phase: 'check', i, activeLine: 4,
      why: `Index ${i} is reachable only if it does not lie beyond maxReach (${maxReach}), the farthest index reached so far.`,
      compare: { left: { label: 'Index', value: i }, right: { label: 'maxReach', value: maxReach }, op: reachable ? '<=' : '>', verdict: reachable ? 'Within reach.' : 'Beyond reach, so the scan fails.' },
      message: `i=${i}: is ${i} > maxReach (${maxReach})? ${reachable ? 'No, so index ' + i + ' is reachable.' : 'Yes, so it is stuck.'}`,
    })
    if (!reachable) {
      push({ phase: 'stuck', i, activeLine: 4, result: false, why: `No earlier jump covers index ${i}, and maxReach is only ${maxReach}, so the last index cannot be reached.`, compare: { left: { label: 'Index', value: i }, right: { label: 'maxReach', value: maxReach }, op: '>', verdict: 'Stuck here.' }, message: `Index ${i} is beyond maxReach (${maxReach}). Return False.` })
      return { input: nums, result: false, frames }
    }
    const candidate = i + nums[i]
    const next = Math.max(maxReach, candidate)
    push({
      phase: 'update', i, activeLine: 5, candidate, previousReach: maxReach, maxReach: next,
      why: `Index ${i} with jump ${nums[i]} reaches ${candidate}, so the farthest reach is the larger of ${maxReach} and ${candidate}.`,
      compare: { left: { label: 'Candidate reach', value: candidate }, right: { label: 'maxReach', value: maxReach }, op: candidate > maxReach ? '>' : '<=', verdict: candidate > maxReach ? 'It extends the reach.' : 'It does not extend the reach.' },
      message: `Jump ${nums[i]} from index ${i} reaches ${candidate}. maxReach = max(${maxReach}, ${candidate}) = ${next}.`,
    })
    maxReach = next
  }

  push({ phase: 'done', i: n, activeLine: 6, result: true, why: 'Every index was reachable, so the last index is reachable too.', message: `Scanned all ${n} indices without getting stuck. Return True.` })
  return { input: nums, result: true, frames }
}

export const code = [
  'FUNCTION canJump(nums)',
  '  maxReach ← 0',
  '  FOR i FROM 0 TO length(nums) − 1',
  '    IF i > maxReach THEN RETURN false',
  '    maxReach ← max(maxReach, i + nums[i])',
  '  RETURN true',
]

export const python = `def can_jump(nums):
    max_reach = 0
    for i in range(len(nums)):
        if i > max_reach:
            return False
        max_reach = max(max_reach, i + nums[i])
    return True`

// Pseudocode line -> Python line. Line 4 covers the test; line 5 is its return.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7 }
