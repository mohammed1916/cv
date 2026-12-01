// 132 Pattern: scan from the right with a monotonic stack of "3" candidates.
// `third` is the best "2" seen so far: a value popped from the stack. Any later (further left)
// value below `third` is the "1" of a pattern.

// Visual limit (not an official constraint): the bars and stack are drawn for at most this many values.
export const VISUAL_LIMIT = 20

export const phases = [
  { id: 'init', label: 'Start', description: 'Empty candidate stack and third = -infinity. Scanning starts at the right end.' },
  { id: 'scan', label: 'Read value', description: 'Read the next value from the right and compare it with third.' },
  { id: 'pop', label: 'Pop candidates', description: 'The stack top is smaller than the value, so pop it and record it as third (the "2").' },
  { id: 'push', label: 'Push candidate', description: 'Push the value as a "3" candidate for values further left.' },
  { id: 'found', label: 'Pattern found', description: 'The value is below third, so it is the "1" of a 132 pattern.' },
  { id: 'done', label: 'Complete', description: 'Every value was scanned and none was below third: no pattern.' },
]

// Official constraints: 1 <= n <= 2 * 10^5 and -10^9 <= nums[i] <= 10^9.
export function parseInput(text) {
  const cleaned = String(text ?? '').trim().replace(/^\[/, '').replace(/\]$/, '')
  const tokens = cleaned.split(/[\s,]+/).filter(Boolean)
  if (tokens.length === 0) throw new Error('Enter at least one integer.')
  const nums = tokens.map(token => {
    if (!/^-?\d+$/.test(token)) throw new Error(`"${token}" is not an integer.`)
    const value = Number(token)
    if (Math.abs(value) > 1e9) throw new Error('Each value must be between -10^9 and 10^9.')
    return value
  })
  if (nums.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} values are drawn.`)
  return nums
}

export function buildTrace(nums) {
  if (nums.length === 0) throw new Error('The array must not be empty.')
  const frames = []
  const stack = [] // indices of "3" candidates; their values decrease from bottom to top
  let third = -Infinity
  let pointer = null
  let result = false

  const snap = fields => frames.push({
    nums: [...nums],
    stackIdx: [...stack],
    stack: stack.map(index => nums[index]),
    third,
    pointer,
    ...fields,
  })

  snap({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until a value falls below third or the scan runs out of values. Here the stack is empty and third is minus infinity, so no "2" exists yet and the scan starts at the right end.', message: 'Start with an empty stack and third = -∞. Scan from the right.' })

  for (let i = nums.length - 1; i >= 0; i--) {
    pointer = i
    const num = nums[i]
    snap({ phase: 'scan', activeLine: 3,
      why: `Read nums[${i}] = ${num} from the right. It is checked against third, the best "2" so far: a value below third that sits to the left closes a 132 pattern.`,
      compare: { left: { label: 'nums[i]', value: num }, right: { label: 'third', value: third }, op: num < third ? '<' : '>=', verdict: num < third ? 'It is below third, so a pattern is complete.' : 'It is not below third, so the scan continues.' },
      message: `Read nums[${i}] = ${num}. Is it below third (${third === -Infinity ? '-∞' : third})?` })

    if (num < third) {
      result = true
      snap({
        phase: 'found', activeLine: 4, found: true, result: true,
        why: `The loop stops here because nums[${i}] = ${num} is below third = ${third}. The "1", "2" and "3" are now in 132 order, so the function returns true before scanning the rest.`,
        compare: { left: { label: 'nums[i]', value: num }, right: { label: 'third', value: third }, op: '<', verdict: 'It is below third, so the pattern is complete.' },
        message: `${num} < ${third}: nums[${i}] is the "1". Third is the "2", and the value that popped it is the "3".`,
      })
      return { input: nums, result, frames }
    }

    while (stack.length && nums[stack[stack.length - 1]] < num) {
      const popped = nums[stack.pop()]
      third = popped
      snap({ phase: 'pop', activeLine: 6, popped,
        why: `Backtrack one candidate: the stack top ${popped} is smaller than ${num}, so it can be the "2" of a pattern whose "3" is ${num}. Pop it and record it as third.`,
        compare: { left: { label: 'stack top', value: popped }, right: { label: 'nums[i]', value: num }, op: '<', verdict: 'It is smaller, so it is popped and becomes third.' },
        message: `Stack top ${popped} < ${num}: pop it. third becomes ${popped}.` })
    }

    stack.push(i)
    snap({ phase: 'push', activeLine: 7, why: `No stack top is below ${num} now, so ${num} stays. Push it as a "3" candidate: values further left may pair with it. The loop then moves to the next value on the left.`, message: `Push ${num} as a "3" candidate. It is now the stack top.` })
  }

  pointer = null
  snap({ phase: 'done', activeLine: 8, result: false, why: 'The loop stops here because every value has been scanned from the right and none fell below third. No "1" was found, so there is no 132 pattern and the result is false.', message: 'No value was below third, so there is no 132 pattern. Result: false.' })
  return { input: nums, result, frames }
}

export const code = [
  'FUNCTION find132pattern(nums)',
  '  stack ← empty; third ← -infinity',
  '  FOR num IN nums, from last to first',
  '    IF num < third THEN RETURN true',
  '    WHILE stack is not empty AND top(stack) < num',
  '      third ← pop(stack)',
  '    push num onto stack',
  '  RETURN false',
]

export const python = `def find132pattern(nums):
    stack = []
    third = float('-inf')
    for num in reversed(nums):
        if num < third:
            return True
        while stack and stack[-1] < num:
            third = stack.pop()
        stack.append(num)
    return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10 }
