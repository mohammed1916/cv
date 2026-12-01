// Stacks: the most significant digit comes first in each list, so pushing the digits onto stacks makes the
// least significant digit the top. Pop both stacks together with a carry, prepending each result digit.
// Official constraints (verified against the recovered statement): each list has 1..100 nodes, each value
// is 0..9, and there are no leading zeros (except the number 0 itself).

export const phases = [
  { id: 'start', label: 'Start', description: 'Read the two numbers, most significant digit first.' },
  { id: 'load_stacks', label: 'Load stacks', description: 'Push nothing new: each list is already a stack whose top is the least significant digit.' },
  { id: 'processing', label: 'Next column', description: 'Continue while either stack has digits or a carry remains.' },
  { id: 'popped1', label: 'Pop first', description: 'Take the top digit of the first number, if any.' },
  { id: 'popped2', label: 'Pop second', description: 'Take the top digit of the second number, if any.' },
  { id: 'digit_created', label: 'Write digit', description: 'The column sum gives one result digit and the next carry.' },
  { id: 'done', label: 'Complete', description: 'Return the result digits, most significant first.' },
]

export function parseInput(text) {
  let input = text
  if (typeof text === 'string') {
    try {
      input = JSON.parse(text.trim())
    } catch {
      throw new Error('Enter {"l1": [...], "l2": [...]} as JSON, most significant digit first.')
    }
  }
  if (!input || !Array.isArray(input.l1) || !Array.isArray(input.l2)) throw new Error('The input needs l1 and l2 digit arrays.')
  const { l1, l2 } = input
  for (const list of [l1, l2]) {
    if (!Array.isArray(list) || list.length < 1 || list.length > 100) throw new Error('Each number needs between 1 and 100 digits.')
    if (!list.every(d => Number.isInteger(d) && d >= 0 && d <= 9)) throw new Error('Each digit must be an integer from 0 to 9.')
    if (list.length > 1 && list[0] === 0) throw new Error('A number must not have leading zeros.')
  }
  return { l1: [...l1], l2: [...l2] }
}

export function buildTrace({ l1, l2 }) {
  const frames = []
  const s1 = [...l1]
  const s2 = [...l2]
  const result = []
  let carry = 0
  let a = null
  let b = null
  let total = null
  const push = (phase, activeLine, message, why, compare = null) => frames.push({
    phase, activeLine, message, why, compare,
    s1: [...s1], s2: [...s2], carry, a, b, total, digit: null,
    result: [...result],
  })

  push('start', 2, `Add [${l1.join('')}] and [${l2.join('')}] from the least significant digit.`,
    `We do this step and repeat it, one column at a time, until both numbers are used up and no carry is left. The stacks give us the last digit first, which is the column where addition starts. Here we add [${l1.join('')}] and [${l2.join('')}].`)
  push('load_stacks', 3, `Top of each stack is the last digit; carry starts at 0.`,
    `Each list is loaded as a stack, so the top is its last digit. The carry starts at 0 because no column has been added yet.`)
  while (s1.length > 0 || s2.length > 0 || carry > 0) {
    push('processing', 4, `Column: carry ${carry}, ${s1.length} digit(s) left in first, ${s2.length} in second.`,
      `Start a new column. The carry is ${carry}, and ${s1.length} and ${s2.length} digits remain in the two numbers. The loop continues because at least one of these is not finished.`)
    total = carry
    a = null
    b = null
    if (s1.length > 0) {
      a = s1.pop()
      total += a
      push('popped1', 6, `Pop ${a} from the first number: running total ${total}.`,
        `Pop the top digit ${a} from the first number and add it to the carry. The running total is now ${total}.`)
    }
    if (s2.length > 0) {
      b = s2.pop()
      total += b
      push('popped2', 7, `Pop ${b} from the second number: running total ${total}.`,
        `Pop the top digit ${b} from the second number and add it. The running total is now ${total}.`)
    }
    carry = Math.floor(total / 10)
    const digit = total % 10
    result.unshift(digit)
    const overflow = total >= 10
    frames.push({
      phase: 'digit_created', activeLine: 9,
      message: `Column sum ${total}: write ${digit}, carry ${carry}.`,
      why: overflow
        ? `The column sum is ${total}, which is ten or more. Write the ones digit ${digit} into the result and carry ${carry} into the next column.`
        : `The column sum is ${total}, which is under ten. Write ${digit} into the result and carry nothing forward.`,
      compare: { left: { label: 'Column sum', value: total }, right: { label: 'Ten', value: 10 }, op: overflow ? '>=' : '<', verdict: overflow ? 'Carry one into the next column.' : 'No carry.' },
      s1: [...s1], s2: [...s2], carry, a, b, total, digit, result: [...result],
    })
  }
  frames.push({
    phase: 'done', activeLine: 10,
    message: `Done: ${result.join('')}.`,
    why: `The loop stops here because both stacks are empty and the carry is 0. Every column has been written, so the result ${result.join('')} is complete.`,
    compare: null,
    s1: [], s2: [], carry, a: null, b: null, total: null, digit: null, result: [...result],
  })
  return { input: { l1, l2 }, result, frames }
}

export const code = [
  'FUNCTION addTwoNumbers(l1, l2)',
  '  s1 ← digits of l1 as a stack; s2 ← digits of l2 as a stack',
  '  carry ← 0; result ← empty list',
  '  WHILE s1 is not empty OR s2 is not empty OR carry > 0',
  '    sum ← carry',
  '    IF s1 is not empty THEN sum ← sum + POP(s1)',
  '    IF s2 is not empty THEN sum ← sum + POP(s2)',
  '    carry ← sum DIV 10',
  '    PREPEND sum MOD 10 TO result',
  '  RETURN result',
]

export const python = `def add_two_numbers(l1, l2):
    s1 = list(l1)
    s2 = list(l2)
    carry = 0
    result = []
    while s1 or s2 or carry > 0:
        total = carry
        if s1:
            total += s1.pop()
        if s2:
            total += s2.pop()
        carry = total // 10
        result.insert(0, total % 10)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 10, 8: 12, 9: 13, 10: 14 }
