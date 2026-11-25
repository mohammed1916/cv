// Deferred addition: + and - push their value onto a stack to be summed at the end;
// * and / act at once on the stack top, so they bind tighter than the pending additions.

// Visual limit only: the step-by-step view keeps every frame, so it accepts at most this many characters.
// The official length is at most 3 * 10^5 characters; the solver itself is not limited here.
export const VISUAL_LIMIT = 120
const VALUE_LIMIT = 2147483647

export const phases = [
  { id: 'init', label: 'Start', description: 'Stack empty, number 0, and the pending operator is + (nothing yet).' },
  { id: 'read_digit', label: 'Read digit', description: 'Extend the current number with this digit.' },
  { id: 'push', label: 'Push pending term', description: 'A pending + pushes the number; a pending - pushes its negation, to be summed later.' },
  { id: 'apply_high', label: 'Apply × or ÷', description: 'A pending × or ÷ combines the stack top with the number now, because it binds tighter.' },
  { id: 'operator', label: 'Remember operator', description: 'Store the operator just read; it applies to the next number.' },
  { id: 'sum', label: 'Sum the stack', description: 'Every deferred term is now on the stack; add them up.' },
  { id: 'done', label: 'Complete', description: 'The sum of the stack is the value of the expression.' },
]

// Official rules: integers and + - * / separated by spaces, a valid expression, every integer in [0, 2^31 - 1].
export function parseInput(text) {
  const expression = String(text ?? '')
  if (!/^[0-9+\-*/\s]*$/.test(expression)) throw new Error('Use only digits, spaces, +, -, * and /.')
  const compact = expression.replace(/\s/g, '')
  if (compact.length === 0) throw new Error('Enter an expression such as 3 + 2 * 2.')
  if (expression.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step view accepts up to ${VISUAL_LIMIT} characters (the official limit is 3 × 10^5).`)
  }
  if (!/^[0-9]/.test(compact) || !/[0-9]$/.test(compact)) throw new Error('The expression must start and end with a number.')
  if (/[+\-*/]{2}/.test(compact)) throw new Error('Two operators in a row are not allowed (there is no unary minus here).')
  for (const number of compact.split(/[+\-*/]/)) {
    if (Number(number) > VALUE_LIMIT) throw new Error('Every integer must fit in 32 bits (at most 2147483647).')
  }
  return expression
}

// Truncates toward zero (BigInt division does this exactly).
function truncDiv(a, b) {
  return Number(BigInt(a) / BigInt(b))
}

export function buildTrace(expression) {
  const frames = []
  const stack = []
  let num = 0
  let op = '+'
  const snap = (phase, activeLine, message, index, touched = null) =>
    frames.push({ phase, activeLine, message, index, num, op, stack: [...stack], touched })

  snap('init', 2, "Start: stack empty, number 0, pending operator '+'.", -1)
  for (let i = 0; i < expression.length; i++) {
    const ch = expression[i]
    if (ch >= '0' && ch <= '9') {
      num = num * 10 + Number(ch)
      snap('read_digit', 5, `Digit ${ch}: the number becomes ${num}.`, i)
    }
    const isOperator = ch === '+' || ch === '-' || ch === '*' || ch === '/'
    if (isOperator || i === expression.length - 1) {
      if (op === '+') {
        stack.push(num)
        snap('push', 7, `Pending '+': push ${num} as a deferred term.`, i, stack.length - 1)
      } else if (op === '-') {
        stack.push(-num)
        snap('push', 8, `Pending '-': push ${-num} (the negated number) as a deferred term.`, i, stack.length - 1)
      } else if (op === '*') {
        const top = stack.pop()
        stack.push(top * num)
        snap('apply_high', 9, `Pending '*': pop ${top}, push ${top} × ${num} = ${top * num}.`, i, stack.length - 1)
      } else {
        if (num === 0) throw new Error('Division by zero')
        const top = stack.pop()
        const quotient = truncDiv(top, num)
        stack.push(quotient)
        snap('apply_high', 10, `Pending '/': pop ${top}, push trunc(${top} / ${num}) = ${quotient}.`, i, stack.length - 1)
      }
      if (isOperator) {
        op = ch
        snap('operator', 11, `Remember '${ch}' for the next number.`, i)
      }
      num = 0
    }
  }

  const total = stack.reduce((sum, value) => sum + value, 0)
  snap('sum', 13, `Sum the stack: ${stack.length ? stack.join(' + ').replace(/\+ -/g, '− ') : '0'} = ${total}.`, expression.length - 1)
  snap('done', 13, `"${expression}" = ${total}.`, expression.length - 1)
  return { input: expression, result: total, frames }
}

export const code = [
  'FUNCTION calculate(s)',
  '  stack ← empty list; num ← 0; op ← +',
  '  FOR i ← 0 TO length(s) − 1',
  '    ch ← s[i]',
  '    IF ch is a digit THEN num ← num × 10 + digit value',
  '    IF ch is an operator OR i is the last index THEN',
  '      IF op = + THEN PUSH num',
  '      ELSE IF op = − THEN PUSH −num',
  '      ELSE IF op = × THEN PUSH POP() × num',
  '      ELSE PUSH trunc(POP() ÷ num)',
  '      IF ch is an operator THEN op ← ch',
  '      num ← 0',
  '  RETURN sum of the stack',
]

export const python = `def calculate(s):
    stack = []
    num = 0
    op = '+'
    for i, ch in enumerate(s):
        if ch.isdigit():
            num = num * 10 + int(ch)
        if i == len(s) - 1 or ch in '+-*/':
            if op == '+':
                stack.append(num)
            elif op == '-':
                stack.append(-num)
            elif op == '*':
                stack.append(stack.pop() * num)
            else:
                top = stack.pop()
                q = abs(top) // abs(num)
                stack.append(q if (top < 0) == (num < 0) else -q)
            if ch in '+-*/':
                op = ch
            num = 0
    return sum(stack)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 5, 5: 7, 6: 8, 7: 10, 8: 12, 9: 14, 10: 17, 11: 19, 12: 21, 13: 22 }
