// Monotonic stack over a doubled walk: positions i = 0..2n-1 visit index i mod n.
// The first pass pushes indices; the second pass only resolves leftovers.

// Visual limit only: every frame stores a full snapshot, so the walkthrough is capped.
// The official limit is 10^4 elements; the solver below has no such cap.
export const VISUAL_LIMIT = 16

export const phases = [
  { id: 'init', label: 'Start', description: 'Create result filled with -1 and an empty stack of indices.' },
  { id: 'visit', label: 'Visit position', description: 'Take the next position of the first pass. Its value may resolve stack entries.' },
  { id: 'wrap', label: 'Wrap-around pass', description: 'Second pass: the same indices are visited again, but nothing new is pushed.' },
  { id: 'pop', label: 'Resolve', description: 'The current value is greater than the stack top, so that top index has found its next greater value.' },
  { id: 'skip', label: 'Keep waiting', description: 'The stack top is at least as large, so nothing is resolved at this position.' },
  { id: 'push', label: 'Push', description: 'During the first pass, push this index so it can wait for a greater value.' },
  { id: 'done', label: 'Complete', description: 'Indices still on the stack have no greater value anywhere; they keep -1.' },
]

export function parseInput(text) {
  const body = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '')
  const parts = body.split(/[\s,]+/).filter(Boolean)
  if (parts.length === 0) throw new Error('Enter at least one integer, e.g. [1,2,1].')
  if (!parts.every(part => /^-?\d+$/.test(part))) throw new Error('Every entry must be an integer.')
  const nums = parts.map(Number)
  if (nums.length > 10000) throw new Error('Official constraint: at most 10^4 elements.')
  if (nums.some(value => Math.abs(value) > 1e9)) throw new Error('Official constraint: -10^9 <= nums[i] <= 10^9.')
  if (nums.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the walkthrough accepts up to ${VISUAL_LIMIT} elements because each step stores a full snapshot.`)
  }
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  const result = new Array(n).fill(-1)
  const stack = []
  const frames = []
  const snap = fields => frames.push({
    nums: [...nums], result: [...result], stack: [...stack],
    i: null, pass: 0, cursor: null, resolved: null, ...fields,
  })

  snap({ phase: 'init', activeLine: 3, why: `We keep one answer slot per position, all -1 for now. The stack will hold positions still waiting for a larger value. We walk the circle twice so every position can see the values that wrap around to the front.`, message: `n = ${n}. result starts as all -1; the stack holds indices whose next greater value is still unknown.` })

  for (let i = 0; i < 2 * n; i += 1) {
    const idx = i % n
    const pass = i < n ? 1 : 2
    snap({
      phase: pass === 2 ? 'wrap' : 'visit', activeLine: 6, i, pass, cursor: idx,
      why: pass === 2
        ? `This is the second lap, so index ${idx} is visited again. We only resolve waiting positions now and push nothing new.`
        : `The walk reaches index ${idx} with value ${nums[idx]}. Before it waits, it must check whether it is the larger value that some waiting position has been looking for.`,
      message: pass === 2
        ? `Second pass: i=${i} visits index ${idx} (value ${nums[idx]}). Resolve leftovers only.`
        : `i=${i} visits index ${idx} (value ${nums[idx]}). Can it resolve anything on the stack?`,
    })

    let popped = false
    while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[idx]) {
      const top = stack[stack.length - 1]
      snap({ phase: 'pop', activeLine: 7, i, pass, cursor: idx,
        why: `The stack top is index ${top} with value ${nums[top]}. We compare it with the current value ${nums[idx]}. The current value is larger, so the top has found its next greater value.`,
        compare: { left: { label: `nums[${top}]`, value: nums[top] }, right: { label: `nums[${idx}]`, value: nums[idx] }, op: '<', verdict: 'Smaller, so the current value resolves it.' },
        message: `nums[${top}] = ${nums[top]} < ${nums[idx]}, so index ${top} has found its next greater value.` })
      stack.pop()
      result[top] = nums[idx]
      popped = true
      snap({ phase: 'pop', activeLine: 8, i, pass, cursor: idx, resolved: top,
        why: `Index ${top} is removed from the stack, and its answer is set to ${nums[idx]}. It no longer needs to wait.`,
        message: `result[${top}] = ${nums[idx]}.` })
    }

    if (!popped && stack.length > 0) {
      const top = stack[stack.length - 1]
      snap({ phase: 'skip', activeLine: 7, i, pass, cursor: idx,
        why: `The stack top is index ${top} with value ${nums[top]}. We compare it with ${nums[idx]}. It is not smaller, so this position does not resolve it and the scan at this index stops.`,
        compare: { left: { label: `nums[${top}]`, value: nums[top] }, right: { label: `nums[${idx}]`, value: nums[idx] }, op: '>=', verdict: 'Not smaller, so nothing is resolved here.' },
        message: `Stack top nums[${top}] = ${nums[top]} is not smaller than ${nums[idx]}, so nothing resolves here.` })
    }

    if (i < n) {
      stack.push(idx)
      snap({ phase: 'push', activeLine: 9, i, pass, cursor: idx,
        why: `Index ${idx} has no known answer yet, so it waits on the stack. The first lap is the only place that pushes, so each position is added exactly once.`,
        message: `First pass: push index ${idx} (value ${nums[idx]}) and wait for a bigger value.` })
    }
  }

  snap({ phase: 'done', activeLine: 10, i: 2 * n, pass: 2, cursor: null,
    why: `The loop stops here because both laps are finished. Indices still on the stack have no larger value anywhere on the circle, so they keep -1.`,
    message: `Done. Indices still on the stack (${stack.length ? stack.join(', ') : 'none'}) keep -1. Result: [${result.join(', ')}]` })
  return { input: [...nums], result: [...result], frames }
}

export const code = [
  'FUNCTION nextGreaterElements(nums)',
  '  n ← length of nums',
  '  result ← n copies of −1',
  '  stack ← empty list of indices',
  '  FOR i ← 0 TO 2n − 1',
  '    idx ← i mod n',
  '    WHILE stack is not empty AND nums[top] < nums[idx]',
  '      result[pop] ← nums[idx]',
  '    IF i < n THEN push idx',
  '  RETURN result',
]

export const python = `def next_greater_elements(nums):
    n = len(nums)
    result = [-1] * n
    stack = []  # indices whose next greater value is still unknown
    for i in range(2 * n):
        idx = i % n
        while stack and nums[stack[-1]] < nums[idx]:
            result[stack.pop()] = nums[idx]
        if i < n:
            stack.append(idx)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 11 }
