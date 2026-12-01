// A monotonic stack over nums2 resolves each value's next greater element the moment a larger
// value arrives. Values still on the stack at the end have no next greater element.

// Visual limit (labelled): the trace shows every stack operation, so nums2 is limited to 20 values here.
// The official range allows up to 1,000 values.
export const VISUAL_LIMIT = 20

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty map of answers and an empty stack.' },
  { id: 'scan', label: 'Scan nums2', description: 'Read the next value from nums2 from left to right.' },
  { id: 'pop', label: 'Resolve', description: 'Pop every smaller value from the stack: the current value is its next greater element.' },
  { id: 'push', label: 'Push', description: 'Push the current value so later larger values can resolve it.' },
  { id: 'answer', label: 'Answer nums1', description: 'For each value of nums1, read its map entry, or -1 when it was never resolved.' },
  { id: 'done', label: 'Complete', description: 'Return the answers in nums1 order.' },
]

// Official constraints: 1 <= nums1.length <= nums2.length <= 1,000; values are distinct within each list;
// every value of nums1 also appears in nums2.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"nums1":[4,1],"nums2":[1,3,4,2]}.')
  }
  const { nums1, nums2 } = data ?? {}
  if (!Array.isArray(nums1) || !Array.isArray(nums2)) throw new Error('nums1 and nums2 must both be arrays.')
  if (!nums1.every(Number.isInteger) || !nums2.every(Number.isInteger)) throw new Error('Every value must be an integer.')
  if (nums1.length < 1 || nums1.length > nums2.length || nums2.length > 1000) {
    throw new Error('Lengths must satisfy 1 <= nums1.length <= nums2.length <= 1000.')
  }
  if (new Set(nums1).size !== nums1.length || new Set(nums2).size !== nums2.length) throw new Error('Values must be distinct within each list.')
  const inSecond = new Set(nums2)
  if (!nums1.every(value => inSecond.has(value))) throw new Error('Every value of nums1 must also appear in nums2.')
  return { nums1, nums2 }
}

export function buildTrace({ nums1, nums2 }) {
  if (nums2.length > VISUAL_LIMIT) {
    throw new Error(`Visual trace limit is ${VISUAL_LIMIT} values in nums2; the solver itself accepts up to 1,000.`)
  }
  const frames = []
  const stack = []
  const resolved = new Map()
  const push = fields => frames.push({
    value: null, index: null, popped: null, answers: null, answered: null, why: '', compare: null,
    ...fields,
    stack: [...stack],
    resolved: [...resolved.entries()],
  })

  push({ phase: 'start', activeLine: 2,
    why: 'We do this step and repeat it for each value of nums2 until every value has been read, then answer each nums1 value from the map. Start with an empty answer map.',
    message: 'Start with an empty answer map and an empty stack.' })
  push({ phase: 'start', activeLine: 3,
    why: 'The stack holds values that still wait for a larger value to their right. The smallest value sits at the bottom.',
    message: 'The stack will hold values still waiting for a larger value, smallest on the bottom.' })

  nums2.forEach((value, index) => {
    push({ phase: 'scan', activeLine: 4, value, index,
      why: `Read ${value} from nums2 at index ${index}. Before it waits, it may settle values that are waiting on the stack.`,
      message: `Read ${value} from nums2 at index ${index}.` })
    while (stack.length > 0 && stack[stack.length - 1] < value) {
      const popped = stack.pop()
      resolved.set(popped, value)
      push({ phase: 'pop', activeLine: 6, value, index, popped,
        why: `The loop keeps popping while the top is smaller than ${value}. ${popped} is smaller, so ${value} is its next greater element.`,
        compare: { left: { label: 'Top of stack', value: popped }, right: { label: 'Current value', value }, op: '<', verdict: 'Smaller, so pop it and record the answer.' },
        message: `${value} is greater than the waiting value ${popped}, so the next greater element of ${popped} is ${value}.` })
    }
    stack.push(value)
    push({ phase: 'push', activeLine: 7, value, index,
      why: `No waiting value on the stack is smaller than ${value}, so the loop stops and ${value} waits for a larger value to its right.`,
      compare: stack.length > 1 ? { left: { label: 'Top of stack', value: stack[stack.length - 2] }, right: { label: 'Current value', value }, op: '>', verdict: 'Not smaller, so the loop stops here and the value is pushed.' } : null,
      message: `Push ${value}. It waits for a larger value.` })
  })

  const answers = []
  for (const x of nums1) {
    const answer = resolved.has(x) ? resolved.get(x) : -1
    answers.push(answer)
    push({ phase: 'answer', activeLine: 8, value: x, answered: [x, answer], answers: [...answers],
      why: answer === -1
        ? `${x} never met a larger value to its right in nums2, so it stays unresolved and its answer is -1.`
        : `${x} was settled when ${answer} arrived to its right, so its answer is ${answer}.`,
      message: `${x} → ${answer === -1 ? '-1 (never resolved)' : answer}.` })
  }
  push({ phase: 'done', activeLine: 9, answers: [...answers],
    why: `Every nums1 value has its answer, and the search through nums2 is finished. The answers are returned in nums1 order.`,
    message: `Done. Answers: [${answers.join(', ')}].` })
  return { input: { nums1, nums2 }, result: answers, frames }
}

export const code = [
  'FUNCTION nextGreaterElement(nums1, nums2)',
  '  nextGreater ← empty map',
  '  stack ← empty stack',
  '  FOR EACH value IN nums2 (left to right)',
  '    WHILE stack is not empty AND top < value',
  '      nextGreater[pop()] ← value',
  '    PUSH value ONTO stack',
  '  answer ← for each x in nums1: nextGreater[x], or −1',
  '  RETURN answer',
]

export const python = `def next_greater_element(nums1, nums2):
    next_greater = {}
    stack = []
    for value in nums2:
        while stack and stack[-1] < value:
            next_greater[stack.pop()] = value
        stack.append(value)
    return [next_greater.get(x, -1) for x in nums1]`

// Pseudocode line -> Python line, for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 8 }
