// Stack of saved outer totals: each '(' saves the running result and its sign, and each ')' restores them.

// Visual limit only: the step-by-step view keeps every frame, so it accepts at most this many characters.
// The solver itself is not limited here; the official length is at most 3 * 10^5 characters.
export const VISUAL_LIMIT = 120

export const phases = [
  { id: 'init', label: 'Start', description: 'Set the running result to 0, the pending number to 0, the sign to +1 and the stack to empty.' },
  { id: 'digit', label: 'Read digit', description: 'Extend the pending number with this digit.' },
  { id: 'op', label: 'Operator', description: 'Commit the pending number with the sign it was read under, then store the new sign.' },
  { id: 'open', label: 'Open parenthesis', description: 'Save the outer result and sign on the stack, then start a fresh sub-result.' },
  { id: 'close', label: 'Close parenthesis', description: 'Commit the inner value, then combine it with the saved outer result and sign.' },
  { id: 'done', label: 'Complete', description: 'Commit the last pending number and return the total.' },
]

// Official rules: digits, + - ( ) and spaces; a valid expression; no unary +; no two operators in a row
// (a minus directly after a parenthesis or at the start is unary and allowed).
export function parseInput(text) {
  const expression = String(text ?? '')
  if (!/^[0-9+\-()\s]*$/.test(expression)) throw new Error('Use only digits, +, -, parentheses and spaces.')
  const compact = expression.replace(/\s/g, '')
  if (compact.length === 0) throw new Error('Enter an expression such as 1 + (2 - 3).')
  if (expression.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: the step-by-step view accepts up to ${VISUAL_LIMIT} characters (the official limit is 3 × 10^5).`)
  }
  if (/[+\-][+\-]/.test(compact)) throw new Error('Two operators in a row are not allowed (a minus after a parenthesis or at the start is unary).')
  if (/(^|\()\+/.test(compact)) throw new Error('A plus sign is not used as a unary operation.')
  let depth = 0
  for (const ch of compact) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (depth < 0) throw new Error('A closing parenthesis has no matching opening parenthesis.')
  }
  if (depth !== 0) throw new Error('Parentheses are not balanced.')
  if (!/[0-9)]$/.test(compact)) throw new Error('The expression must end with a number or a closing parenthesis.')
  return expression
}

export function buildTrace(expression) {
  const frames = []
  const stack = []
  let result = 0
  let num = 0
  let sign = 1
  const snap = (phase, activeLine, message, index, ch, why, compare = null) =>
    frames.push({ phase, activeLine, message, index, ch, why, compare, result, num, sign, stack: stack.map(entry => ({ ...entry })) })

  snap('init', 2, 'Start: result = 0, number = 0, sign = +1, stack empty.', -1, null,
    'We read the expression one character at a time and repeat until the last character is read. Each step updates the running result, the pending number, or the stack. Before reading anything, result is 0, the number is 0, the sign is +1 and the stack is empty.')
  for (let i = 0; i < expression.length; i++) {
    const ch = expression[i]
    if (ch === ' ') continue
    if (ch >= '0' && ch <= '9') {
      const before = num
      num = num * 10 + Number(ch)
      snap('digit', 5, `Digit ${ch}: the pending number becomes ${num}.`, i, ch,
        `${ch} is a digit, so it extends the pending number: ${before} × 10 + ${ch} = ${num}. The number is not added yet, because more digits may follow.`)
    } else if (ch === '+' || ch === '-') {
      const finished = num
      const contribution = sign * num
      result += contribution
      num = 0
      sign = ch === '+' ? 1 : -1
      snap('op', 7, `'${ch}': commit the pending value into result = ${result}; the next number has sign ${sign > 0 ? '+1' : '-1'}.`, i, ch,
        `'${ch}' ends the number ${finished}. It is added to result with its sign: ${contribution >= 0 ? '+' : ''}${contribution}, so result is now ${result}. The next number will use sign ${sign > 0 ? '+1' : '-1'}.`)
    } else if (ch === '(') {
      stack.push({ result, sign })
      const savedResult = result
      const savedSign = sign
      result = 0
      sign = 1
      snap('open', 9, `'(': save result and sign on the stack, then start a sub-result.`, i, ch,
        `'(' starts a sub-expression. The outer result ${savedResult} and sign ${savedSign > 0 ? '+1' : '-1'} are saved on the stack, so they can return at the matching ')'. The inside starts from 0 with sign +1.`)
    } else if (ch === ')') {
      result += sign * num
      num = 0
      const inner = result
      const saved = stack.pop()
      result = saved.result + saved.sign * result
      sign = saved.sign
      snap('close', 12, `')': the inner value is combined with the saved outer result: result = ${result}.`, i, ch,
        `')' closes the sub-expression with inner value ${inner}. The saved outer result ${saved.result} is combined with it using the saved sign ${saved.sign > 0 ? '+1' : '-1'}: ${saved.result} + (${saved.sign}) × ${inner} = ${result}.`)
    }
  }

  const total = (result + sign * num) || 0
  const lastNumber = num
  result = total
  num = 0
  snap('done', 14, `Final: result + sign × number = ${total}.`, expression.length - 1, null,
    `The loop stops here because every character has been read. The last pending number ${lastNumber} still needs its sign, so the answer is result + sign × number = ${total}.`)
  return { input: expression, result: total, frames }
}

export const code = [
  'FUNCTION calculate(s)',
  '  stack ← empty list; result ← 0; num ← 0; sign ← +1',
  '  FOR EACH ch IN s',
  '    IF ch is a digit THEN',
  '      num ← num × 10 + digit value',
  "    ELSE IF ch is '+' or '-' THEN",
  '      result ← result + sign × num; num ← 0; sign ← +1 or −1',
  "    ELSE IF ch is '(' THEN",
  '      push result, then sign, onto stack; result ← 0; sign ← +1',
  "    ELSE IF ch is ')' THEN",
  '      result ← result + sign × num; num ← 0',
  '      sign ← pop(); result ← pop() + sign × result',
  '    (a space is skipped)',
  '  RETURN result + sign × num',
]

export const python = `def calculate(s):
    stack = []
    result = 0
    num = 0
    sign = 1
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch in '+-':
            result += sign * num
            num = 0
            sign = 1 if ch == '+' else -1
        elif ch == '(':
            stack.append(result)
            stack.append(sign)
            result = 0
            sign = 1
        elif ch == ')':
            result += sign * num
            num = 0
            sign = stack.pop()
            result = stack.pop() + sign * result
    return result + sign * num`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 7, 5: 8, 6: 9, 7: 10, 8: 13, 9: 14, 10: 18, 11: 19, 12: 21, 13: 6, 14: 23 }
