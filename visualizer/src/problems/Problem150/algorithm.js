// Stack evaluation of postfix tokens. Official token form: an integer in [-200, 200] or one of + - * /.
// Visual limit (not a solver limit): at most 15 tokens, so each step fits on screen.
export const phases = [
  { id: 'start', label: 'Empty stack', description: 'Start with an empty stack. Numbers wait on it until an operator needs them.' },
  { id: 'read', label: 'Read token', description: 'Look at the next token from left to right.' },
  { id: 'pop-right', label: 'Pop right operand', description: 'An operator takes the top value first. That value is the right operand.' },
  { id: 'pop-left', label: 'Pop left operand', description: 'The next value down is the left operand, because it was pushed earlier.' },
  { id: 'apply', label: 'Apply operator', description: 'Compute left (operator) right. Division truncates toward zero.' },
  { id: 'push', label: 'Push value', description: 'Put a number, or the result of an operator, on top of the stack.' },
  { id: 'done', label: 'Answer', description: 'When the tokens are used up, exactly one value remains: the answer.' },
]

const OPERATORS = ['+', '-', '*', '/']
export const VISUAL_TOKEN_LIMIT = 15

export function parseInput(text) {
  let tokens
  try {
    tokens = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter a JSON array of tokens, such as ["2","1","+"].')
  }
  if (!Array.isArray(tokens) || tokens.length < 1) throw new Error('Enter a JSON array of at least one token.')
  if (tokens.length > VISUAL_TOKEN_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_TOKEN_LIMIT} tokens (the solver itself has no such limit).`)
  tokens.forEach((t, i) => {
    if (typeof t !== 'string' || !(OPERATORS.includes(t) || (/^-?\d+$/.test(t) && Math.abs(Number(t)) <= 200))) {
      throw new Error(`Token ${i + 1} must be +, -, *, / or an integer from -200 to 200 written as a string.`)
    }
  })
  return tokens
}

export function buildTrace(tokens) {
  const stack = []
  const frames = []
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, ti: -1, token: null, stack: [...stack], a: null, b: null, op: null, value: null, ...extra,
  })

  // Each frame's `why` is built from that frame's own values. Operator reads carry a compare: stack size against 2.
  const compareFor = frame => (frame.phase === "read" && frame.op !== null
    ? { left: { label: "Stack size", value: frame.stack.length }, right: { label: "Needed", value: 2 }, op: "≥", verdict: "The stack holds enough values for this operator." }
    : null);
  const annotate = () => frames.map(frame => ({ ...frame, compare: compareFor(frame) }));

  snap('start', 2, 'The stack is empty. Read the tokens from left to right.', {
    why: 'We do this step and repeat it until every token has been read. The stack starts empty, so no value is waiting for an operator yet.',
  })
  tokens.forEach((token, ti) => {
    if (!OPERATORS.includes(token)) {
      snap('read', 3, `Token ${token} is a number, so the loop reads it.`, {
        ti, token, why: `${token} is not an operator, so it is a value. It waits on the stack, which holds ${stack.length} value(s) now.`,
      })
      stack.push(Number(token))
      snap('push', 10, `Push ${token}. Stack: [${stack.join(', ')}].`, {
        ti, token, why: `Push ${token}: it is now the newest value, so the next operator will pop it first.`,
      })
      return
    }
    snap('read', 3, `Token ${token} is an operator, so it needs two values.`, {
      ti, token, op: token, why: `${token} needs two values. The stack holds ${stack.length}, so the check decides whether it can run.`,
    })
    if (stack.length < 2) throw new Error(`Token ${ti + 1}: ${token} needs two values on the stack.`)
    const b = stack.pop()
    snap('pop-right', 5, `Pop ${b}: it becomes the right operand b.`, {
      ti, token, op: token, b, why: `${b} was pushed last, so it sits on top and is popped first as the right operand.`,
    })
    const a = stack.pop()
    snap('pop-left', 6, `Pop ${a}: it becomes the left operand a.`, {
      ti, token, op: token, a, b, why: `${a} was pushed before ${b}, so after popping ${b}, it is the left operand.`,
    })
    if (token === '/' && b === 0) throw new Error(`Token ${ti + 1}: division by zero.`)
    const value = token === '+' ? a + b
      : token === '-' ? a - b
        : token === '*' ? a * b
          : (Math.trunc(a / b) || 0)
    const note = token === '/' ? ' Division truncates toward zero.' : ''
    const order = token === '-' || token === '/' ? ` The left value ${a} comes first, so the order matters.` : ''
    snap('apply', 7, `${a} ${token} ${b} = ${value}.${note}`, {
      ti, token, op: token, a, b, value, why: `Compute ${a} ${token} ${b} = ${value}.${order}`,
    })
    stack.push(value)
    snap('push', 8, `Push ${value}. Stack: [${stack.join(', ')}].`, {
      ti, token, op: token, a, b, value, why: `${value} replaces ${a} and ${b}, so the stack has one fewer value and this result waits for the next token.`,
    })
  })
  if (stack.length !== 1) throw new Error(`The tokens leave ${stack.length} values on the stack; exactly one must remain.`)
  const result = stack[0]
  snap('done', 11, `Only ${result} is left, so that is the value of the expression.`, {
    value: result, stack: [result], why: `The loop stops here because all ${tokens.length} token(s) have been read. The one value left, ${result}, is the answer.`,
  })
  return { input: tokens, result, frames: annotate() }
}

export const code = [
  'FUNCTION evalRPN(tokens)',
  '  stack ← empty list',
  '  FOR EACH t IN tokens',
  '    IF t is an operator THEN',
  '      b ← pop(stack)',
  '      a ← pop(stack)',
  '      result ← a op b, division truncated toward zero',
  '      push(stack, result)',
  '    ELSE',
  '      push(stack, integer(t))',
  '  RETURN the only value left in stack',
]

export const python = `def eval_rpn(tokens):
    stack = []
    for t in tokens:
        if t in ('+', '-', '*', '/'):
            b = stack.pop()
            a = stack.pop()
            if t == '+':
                result = a + b
            elif t == '-':
                result = a - b
            elif t == '*':
                result = a * b
            else:
                result = int(a / b)
            stack.append(result)
        else:
            stack.append(int(t))
    return stack[-1]`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 15, 9: 16, 10: 17, 11: 18 }
