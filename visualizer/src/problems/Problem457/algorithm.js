// Circular Array Loop: Floyd's fast/slow pointers, restricted to steps that keep one direction
// and never step onto the same index. A meeting of the two pointers proves a valid cycle.

// Visual limit (not an official constraint): the ring is drawn for at most this many values.
export const VISUAL_LIMIT = 16

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the array length. Every start index is tried in turn.' },
  { id: 'start', label: 'Choose start', description: 'Fix the direction from nums[start] and reset slow and fast to start.' },
  { id: 'move', label: 'Move pointer', description: 'Move slow one step or fast one step; the new index must keep the direction.' },
  { id: 'blocked', label: 'Step rejected', description: 'The next index changes direction or is a self-loop, so this start cannot form a cycle.' },
  { id: 'found', label: 'Cycle found', description: 'The pointers met after valid steps: a cycle of length greater than one exists.' },
  { id: 'done', label: 'Complete', description: 'No start produced a valid cycle.' },
]

// Official constraints: 1 <= n <= 5000, -1000 <= nums[i] <= 1000, and nums[i] != 0.
export function parseInput(text) {
  const tokens = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '').split(/[\s,]+/).filter(Boolean)
  if (tokens.length === 0) throw new Error('Enter at least one non-zero integer.')
  const nums = tokens.map(token => {
    if (!/^-?\d+$/.test(token)) throw new Error(`"${token}" is not an integer.`)
    const value = Number(token)
    if (value === 0) throw new Error('Each value must be non-zero.')
    if (Math.abs(value) > 1000) throw new Error('Each value must be between -1000 and 1000.')
    return value
  })
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} values are drawn.`)
  return nums
}

export function buildTrace(nums) {
  const n = nums.length
  if (n === 0) throw new Error('The array must not be empty.')
  const frames = []
  const next = index => (((index + nums[index]) % n) + n) % n
  // A step from index c is allowed when the landing index keeps the direction and is not c itself.
  const canStep = (index, forward) => {
    const target = next(index)
    return (nums[target] > 0) === forward && target !== index
  }
  let start = null
  let slow = null
  let fast = null
  let forward = null
  let result = false

  const snap = fields => frames.push({
    nums: [...nums],
    start,
    slow,
    fast,
    forward,
    ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until a start index finds a same-direction cycle or every start has been tried. Here the array length is read, and each start index will be tried in turn.', message: `Array of length ${n}. Try each start index; the direction is the sign of its value.` })

  for (let s = 0; s < n; s++) {
    start = s
    forward = nums[s] > 0
    slow = s
    fast = s
    snap({ phase: 'start', activeLine: 5, why: `Start ${s} fixes the direction from nums[${s}] = ${nums[s]}, so the walk may only keep ${forward ? 'forward' : 'backward'} steps. Slow and fast both begin here.`, message: `Start ${s}: direction ${forward ? 'forward' : 'backward'}. Slow and fast both begin at ${s}.` })

    for (;;) {
      if (!canStep(slow, forward)) {
        snap({ phase: 'blocked', activeLine: 7, why: `The loop stops for this start because the next index from slow=${slow} would change direction or land on itself. A cycle cannot pass through this index.`, message: `From slow=${slow} the step to ${next(slow)} changes direction or is a self-loop. Stop this start.` })
        break
      }
      slow = next(slow)
      snap({ phase: 'move', activeLine: 8, why: `Slow takes one valid step. The landing index keeps the direction and is not a self-loop, so the step is allowed. Slow is now ${slow}.`, message: `Slow moves one step to ${slow}.` })

      if (!canStep(fast, forward)) {
        snap({ phase: 'blocked', activeLine: 9, why: `The loop stops for this start because fast=${fast} has no valid next step in this direction. No cycle can be built from this start.`, message: `From fast=${fast} the next step is not allowed. Stop this start.` })
        break
      }
      fast = next(fast)
      snap({ phase: 'move', activeLine: 10, why: `Fast takes its first valid step to ${fast}. Fast moves two steps for every one of slow, so the gap between them closes.`, message: `Fast moves one step to ${fast}.` })

      if (!canStep(fast, forward)) {
        snap({ phase: 'blocked', activeLine: 11, why: `The loop stops for this start because fast=${fast} cannot take its second step in this direction.`, message: `From fast=${fast} the second step is not allowed. Stop this start.` })
        break
      }
      fast = next(fast)
      snap({ phase: 'move', activeLine: 12, why: `Fast takes its second valid step to ${fast}. Both pointers have moved only on allowed steps, so a meeting would prove a cycle.`, message: `Fast moves a second step to ${fast}.` })

      if (slow === fast) {
        result = true
        snap({ phase: 'found', activeLine: 13, found: true, result: true,
        why: `The loop stops here because slow and fast meet at ${slow}. Pointers moving at different speeds can only meet on a cycle, so a same-direction cycle exists and the function returns true.`,
        compare: { left: { label: 'slow', value: slow }, right: { label: 'fast', value: fast }, op: '=', verdict: 'They meet, so a cycle exists.' },
        message: `Slow and fast meet at ${slow}: a cycle of length above one, all in one direction.` })
        return { input: nums, result, frames }
      }
    }
  }

  start = null
  slow = null
  fast = null
  snap({ phase: 'done', activeLine: 14, result: false, why: 'The loop stops here because every start index has been tried and none produced a meeting. No same-direction cycle exists, so the result is false.', message: 'No start index leads to a valid cycle. Result: false.' })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION circularArrayLoop(nums)',
  '  n ← length(nums)',
  '  FOR start ← 0 TO n - 1',
  '    forward ← nums[start] > 0',
  '    slow ← start; fast ← start',
  '    LOOP',
  '      IF NOT canStep(slow, forward) THEN BREAK',
  '      slow ← next(slow)',
  '      IF NOT canStep(fast, forward) THEN BREAK',
  '      fast ← next(fast)',
  '      IF NOT canStep(fast, forward) THEN BREAK',
  '      fast ← next(fast)',
  '      IF slow = fast THEN RETURN true',
  '  RETURN false',
]

export const python = `def circular_array_loop(nums):
    n = len(nums)

    def next_index(i):
        return (i + nums[i]) % n

    def can_step(i, forward):
        target = next_index(i)
        return (nums[target] > 0) == forward and target != i

    for start in range(n):
        forward = nums[start] > 0
        slow = fast = start
        while True:
            if not can_step(slow, forward):
                break
            slow = next_index(slow)
            if not can_step(fast, forward):
                break
            fast = next_index(fast)
            if not can_step(fast, forward):
                break
            fast = next_index(fast)
            if slow == fast:
                return True
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 8: 17, 9: 18, 10: 20, 11: 21, 12: 23, 13: 24, 14: 26 }
