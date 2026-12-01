// Choose three cut indices i < j < k that leave four nonempty parts with equal sums:
//   [0..i-1], [i+1..j-1], [j+1..k-1], [k+1..n-1]. The cut values themselves are excluded.
// Prefix sums give each part in O(1). For each middle cut j, the left sums that match the
// middle part are remembered in a set; the right cut k then looks for its part's sum there.
//
// Bounds: the constraints below are NOT verified against the local statement archive
// (the local draft is marked as pending). The solver is not limited by them; the trace is
// limited to VISUAL_LIMIT values so the frames stay readable.

export const VISUAL_LIMIT = 16

export const phases = [
  { id: 'init', label: 'Start', description: 'Build prefix sums so any part sum is one subtraction.' },
  { id: 'prefix', label: 'Prefix sums', description: 'pre[x] is the sum of the first x values.' },
  { id: 'none', label: 'Too short', description: 'Four nonempty parts need at least seven values, so no split exists.' },
  { id: 'middle', label: 'Middle cut j', description: 'Fix the middle cut j and start a fresh set of matching left sums.' },
  { id: 'left', label: 'Left cut i', description: 'If the left part equals the middle part, remember its sum.' },
  { id: 'right', label: 'Right cut k', description: 'Check the right cut: the last two parts must match, and the third part must be a remembered left sum.' },
  { id: 'found', label: 'Found', description: 'All four parts are equal, so the answer is true.' },
  { id: 'done', label: 'Complete', description: 'No triple of cuts produced four equal parts.' },
]

export function parseInput(text) {
  let nums
  try {
    nums = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the array as JSON, e.g. [1,2,3,4,5,6,7].')
  }
  if (!Array.isArray(nums) || nums.length === 0) throw new Error('Enter at least one value.')
  if (nums.some(value => !Number.isInteger(value))) throw new Error('Values must be whole numbers.')
  if (nums.some(value => Math.abs(value) > 1000000)) throw new Error('Values must be between -1000000 and 1000000 (unverified bound).')
  return nums
}

// Unrestricted solver with prefix sums.
export function solveSplitArray(nums) {
  const n = nums.length
  if (n < 7) return false
  const pre = [0]
  for (let x = 0; x < n; x++) pre.push(pre[x] + nums[x])
  for (let j = 3; j <= n - 4; j++) {
    const seen = new Set()
    for (let i = 1; i <= j - 2; i++) {
      if (pre[i] === pre[j] - pre[i + 1]) seen.add(pre[i])
    }
    for (let k = j + 2; k <= n - 2; k++) {
      const third = pre[k] - pre[j + 1]
      if (pre[n] - pre[k + 1] === third && seen.has(third)) return true
    }
  }
  return false
}

export function buildTrace(nums) {
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit: ${VISUAL_LIMIT} values at most. The solver itself has no such limit.`)
  }
  const n = nums.length
  const frames = []
  const push = fields => frames.push({
    nums: [...nums], pre: null, cuts: null, parts: null, seen: null, found: false, result: null, message: '', ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: `We do this step and repeat it for each middle cut until a right cut gives four equal parts, or the cuts run out. Here there are ${n} values, and we need three cuts that leave four nonempty parts of equal sum.`,
    message: `${n} values. Looking for cuts i < j < k that make four equal parts.` })
  if (n < 7) {
    push({ phase: 'none', activeLine: 3,
      why: `Four nonempty parts need at least 7 values, because three cut values sit between them. With ${n} values there is no room, so the loop never starts.`,
      compare: { left: { label: 'Values', value: n }, right: { label: 'Needed', value: 7 }, op: '<', verdict: 'Too few values, so no split exists.' },
      message: `Only ${n} values: four nonempty parts need at least 7, so the answer is false.` })
    push({ phase: 'done', activeLine: 11, result: false,
      why: 'The loop stops here before it starts because the array is too short. The answer is false.',
      message: 'Done. No split exists.' })
    return { input: nums, result: false, frames }
  }

  const pre = [0]
  for (let x = 0; x < n; x++) pre.push(pre[x] + nums[x])
  push({ phase: 'prefix', activeLine: 5, pre: [...pre],
    why: `Prefix sums let any part's sum be read with one subtraction. The total is pre[${n}] = ${pre[n]}, and any part is pre[end] minus pre[start], so every comparison below is one subtraction each.`,
    message: `Prefix sums: pre[${n}] = ${pre[n]} is the total.` })

  for (let j = 3; j <= n - 4; j++) {
    const seen = new Set()
    push({ phase: 'middle', activeLine: 6, cuts: { j }, seen: [],
      why: `Fix the middle cut at j=${j}. The left cut i must sit before it, so we start with an empty set of left sums that could match the middle part.`,
      message: `Middle cut j=${j}. Start with no remembered left sums.` })
    for (let i = 1; i <= j - 2; i++) {
      const left = pre[i]
      const mid = pre[j] - pre[i + 1]
      const matched = left === mid
      if (matched) seen.add(left)
      push({ phase: 'left', activeLine: matched ? 8 : 7, cuts: { i, j }, parts: [left, mid], seen: [...seen],
        why: `With the middle cut at ${j} and the left cut at ${i}, the left part sums to ${left} and the middle part sums to ${mid}. ${matched ? 'They are equal, so this sum is remembered as a candidate.' : 'They differ, so this left cut cannot be the first of four equal parts.'}`,
        compare: { left: { label: 'Left part', value: left }, right: { label: 'Middle part', value: mid }, op: matched ? '=' : '!=', verdict: matched ? 'Equal, so the sum is remembered.' : 'Different, so nothing is remembered.' },
        message: matched
          ? `Left cut i=${i}: left part ${left} equals middle part ${mid}. Remember ${left}.`
          : `Left cut i=${i}: left part ${left} differs from middle part ${mid}.` })
    }
    for (let k = j + 2; k <= n - 2; k++) {
      const third = pre[k] - pre[j + 1]
      const last = pre[n] - pre[k + 1]
      const hit = last === third && seen.has(third)
      push({ phase: 'right', activeLine: 10, cuts: { i: null, j, k }, parts: [third, last], seen: [...seen],
        why: `With the right cut at ${k}, the third part sums to ${third} and the last part to ${last}. ${hit ? `The last part matches, and ${third} is a remembered left sum, so the split is found.` : 'The check needs the last part to equal the third and the third to be remembered. If either fails, the next right cut is tried.'}`,
        compare: { left: { label: 'Third part', value: third }, right: { label: 'Last part', value: last }, op: third === last ? '=' : '!=', verdict: hit ? 'Equal, and the third part is remembered.' : 'Not a match, so try the next right cut.' },
        message: `Right cut k=${k}: third part ${third}, last part ${last}. ${hit ? `Both match a remembered left sum ${third}.` : seen.has(third) && last === third ? '' : 'Not all four equal.'}`.trim() })
      if (hit) {
        push({ phase: 'found', activeLine: 10, cuts: { j, k }, parts: [third, last], seen: [...seen], found: true, result: true,
          why: `The loop stops here because cuts j=${j} and k=${k} give four equal parts of sum ${third}. The search can end with true.`,
          message: `Found: cuts j=${j}, k=${k} with four equal parts of sum ${third}.` })
        return { input: nums, result: true, frames }
      }
    }
  }

  push({ phase: 'done', activeLine: 11, result: false,
    why: `The loop stops here because every middle cut from 3 to ${n - 4} has been tried, and no right cut gave four equal parts. The answer is false.`,
    message: 'Done. No triple of cuts gives four equal parts.' })
  return { input: nums, result: false, frames }
}

export const code = [
  'FUNCTION splitArray(nums)',
  '  n ← length(nums)',
  '  IF n < 7 THEN RETURN false',
  '  pre ← prefix sums of nums',
  '  pre[x + 1] ← pre[x] + nums[x] for every x',
  '  FOR j FROM 3 TO n - 4              // middle cut',
  '    seen ← empty set',
  '    FOR i FROM 1 TO j - 2            // left cut',
  '      IF pre[i] = pre[j] - pre[i + 1] THEN ADD pre[i] TO seen',
  '    FOR k FROM j + 2 TO n - 2        // right cut',
  '      IF pre[n] - pre[k + 1] = pre[k] - pre[j + 1] AND pre[k] - pre[j + 1] IN seen THEN RETURN true',
  '  RETURN false',
]

export const python = `def split_array(nums):
    n = len(nums)
    if n < 7:
        return False
    pre = [0] * (n + 1)
    for x in range(n):
        pre[x + 1] = pre[x] + nums[x]
    for j in range(3, n - 3):
        seen = set()
        for i in range(1, j - 1):
            if pre[i] == pre[j] - pre[i + 1]:
                seen.add(pre[i])
        for k in range(j + 2, n - 1):
            if pre[n] - pre[k + 1] == pre[k] - pre[j + 1] and pre[k] - pre[j + 1] in seen:
                return True
    return False`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 10, 8: 11, 9: 13, 10: 14, 11: 16 }
