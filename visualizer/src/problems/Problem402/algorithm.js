// Monotonic stack: keep digits in increasing order. A smaller digit removes larger digits
// still on the stack while removals remain, so the leftmost digits are as small as possible.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty stack and k removals to spend.' },
  { id: 'process', label: 'Read digit', description: 'Take the next digit from left to right.' },
  { id: 'pop', label: 'Pop larger digit', description: 'The top digit is larger than the current digit and a removal remains, so remove it.' },
  { id: 'push', label: 'Push digit', description: 'Push the current digit onto the stack.' },
  { id: 'trim_end', label: 'Trim from end', description: 'Removals are left, so drop digits from the end (the stack is non-decreasing).' },
  { id: 'trim_zeros', label: 'Strip zeros', description: 'Remove leading zeros from the remaining digits.' },
  { id: 'done', label: 'Return', description: 'Return the smallest number, or "0" if no digits remain.' },
]

// Official constraints: 1 <= k <= num.length <= 10^5, digits only, no leading zeros except "0".
// The visual also allows k = 0 as a teaching boundary (no removals).
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"num": "1432219", "k": 3}.')
  }
  const { num, k } = parsed ?? {}
  if (typeof num !== 'string' || !/^\d+$/.test(num)) throw new Error('num must be a string of digits.')
  if (num.length > 1 && num[0] === '0') throw new Error('num must not have leading zeros except the single digit 0.')
  if (!Number.isInteger(k) || k < 0 || k > num.length) throw new Error('k must be an integer from 0 to the length of num.')
  return { num, k }
}

export function buildTrace({ num, k }) {
  const frames = []
  const stack = []
  let remaining = k
  const push = fields => frames.push({ stack: [...stack], remaining, index: null, digit: null, removed: null, text: null, ...fields })

  push({ phase: 'init', activeLine: 2, message: `Remove ${k} digit(s) from ${num}. The stack starts empty.` })
  for (let index = 0; index < num.length; index++) {
    const digit = num[index]
    push({ phase: 'process', activeLine: 3, index, digit, message: `Read digit ${digit} at position ${index}.` })
    while (stack.length > 0 && remaining > 0 && stack[stack.length - 1] > digit) {
      const removed = stack.pop()
      remaining -= 1
      push({ phase: 'pop', activeLine: 5, index, digit, removed, message: `Top ${removed} > ${digit} and removals remain: pop ${removed}, k is now ${remaining}.` })
    }
    stack.push(digit)
    push({ phase: 'push', activeLine: 6, index, digit, message: `Push ${digit}.` })
  }
  if (remaining > 0) {
    const kept = stack.slice(0, stack.length - remaining)
    stack.length = 0
    stack.push(...kept)
    push({ phase: 'trim_end', activeLine: 7, message: `${remaining} removal(s) still left: drop the last ${remaining} digit(s) of the stack.` })
  }
  const joined = stack.join('')
  const result = joined.replace(/^0+/, '') || '0'
  push({ phase: 'trim_zeros', activeLine: 8, text: joined, message: `Stack reads "${joined}"; without leading zeros it is "${result}".` })
  push({ phase: 'done', activeLine: 9, text: result, message: `Final result: "${result}".` })
  return { input: { num, k }, result, frames }
}

export const code = [
  'FUNCTION removeKdigits(num, k)',
  '  stack ← empty list',
  '  FOR EACH digit IN num',
  '    WHILE stack is not empty AND k > 0 AND top(stack) > digit',
  '      POP stack; k ← k − 1',
  '    PUSH digit onto stack',
  '  IF k > 0 THEN REMOVE the last k entries of stack',
  '  result ← stack as text, with leading zeros removed',
  '  RETURN result, or "0" if result is empty',
]

export const python = `def remove_k_digits(num, k):
    stack = []
    for digit in num:
        while stack and k > 0 and stack[-1] > digit:
            stack.pop()
            k -= 1
        stack.append(digit)
    if k > 0:
        stack = stack[:-k]
    result = "".join(stack).lstrip("0")
    return result if result else "0"`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 10, 9: 11 }
