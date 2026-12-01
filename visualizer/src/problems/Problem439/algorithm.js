// Scan from the right with a stack: a condition collapses the two values on top of the stack.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the last character with an empty stack.' },
  { id: 'skip_colon', label: 'Skip colon', description: 'A colon only separates branches, so it is passed over without a push.' },
  { id: 'push_char', label: 'Push value', description: 'A digit, T or F is a finished value, so push it onto the stack.' },
  { id: 'process_ternary', label: 'Collapse condition', description: 'A question mark pops the true branch and the false branch, keeps the selected one, and skips its condition.' },
  { id: 'complete', label: 'Complete', description: 'The single value left on the stack is the answer.' },
]

// Constraints are NOT verified against a local statement copy (raw file missing locally).
// Checked here: a non-empty string of digits, T, F, ? and :, forming one well-formed expression.
export function parseInput(text) {
  const expression = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[0-9TF?:]+$/.test(expression)) throw new Error('Use only digits 0-9, T, F, ? and : in the expression.')
  if (expression.length > 10000) throw new Error('The expression may be at most 10000 characters.')
  const [, end] = evaluateAt(expression, 0)
  if (end !== expression.length) throw new Error('The expression is not one well-formed ternary expression.')
  return expression
}

// Left-to-right reference evaluator used only for validation, not for the traced solution.
function evaluateAt(expression, index) {
  if (expression[index + 1] !== '?') {
    if (!/[0-9TF]/.test(expression[index] ?? '')) throw new Error('The expression is not well-formed.')
    return [expression[index], index + 1]
  }
  const condition = expression[index]
  const [whenTrue, afterTrue] = evaluateAt(expression, index + 2)
  if (expression[afterTrue] !== ':') throw new Error('The expression is not well-formed.')
  const [whenFalse, afterFalse] = evaluateAt(expression, afterTrue + 1)
  return [condition === 'T' ? whenTrue : whenFalse, afterFalse]
}

export function buildTrace(expression) {
  const frames = []
  const stack = []
  const push = fields => frames.push({ at: null, stack: [...stack], condition: null, ...fields })

  let i = expression.length - 1
  push({ phase: 'init', activeLine: 2,
    why: `We scan from the right and repeat one step per character until the left end is passed. Each step either pushes a finished value or collapses a condition with the two values above it. Start at index ${i} with an empty stack.`,
    message: `Start from the right end of "${expression}" with an empty stack.` })

  while (i >= 0) {
    const c = expression[i]
    if (c === ':') {
      push({ phase: 'skip_colon', activeLine: 6, at: i,
        why: `Index ${i} is a colon. It only separates the two branches of a condition, so it carries no value and nothing is pushed.`,
        message: `Index ${i} is ':': skip it.` })
      i -= 1
    } else if (c === '?') {
      const condition = expression[i - 1]
      const whenTrue = stack.pop()
      const whenFalse = stack.pop()
      const chosen = condition === 'T' ? whenTrue : whenFalse
      stack.push(chosen)
      push({ phase: 'process_ternary', activeLine: 10, at: i, condition,
        compare: { left: { label: 'Condition', value: condition }, right: { label: 'Test', value: 'T' }, op: condition === 'T' ? '=' : '≠', verdict: condition === 'T' ? 'True, so keep the branch just before the question mark.' : 'False, so keep the other branch.' },
        why: `The question mark at ${i} has the condition '${condition}' at ${i - 1}. Its two branch values are the top of the stack, and the ${condition === 'T' ? 'first' : 'second'} pop is the one that is kept.`,
        message: `Condition '${condition}' at ${i - 1}: keep ${condition === 'T' ? 'the true' : 'the false'} branch '${chosen}'.` })
      i -= 2
    } else {
      stack.push(c)
      push({ phase: 'push_char', activeLine: 12, at: i,
        why: `The character '${c}' at index ${i} is a finished value, so it goes onto the stack for a condition to the left to use.`,
        message: `Push '${c}' from index ${i}.` })
      i -= 1
    }
  }

  push({ phase: 'complete', activeLine: 13, at: null,
    why: `The loop stops here because index ${i} has passed the left end. Every condition has been collapsed, so the one value left on the stack is the answer '${stack[stack.length - 1]}'.`,
    message: `Done: the answer is '${stack[stack.length - 1]}'.` })
  return { input: expression, result: stack[stack.length - 1], frames }
}

export const code = [
  'FUNCTION parseTernary(expression)',
  '  stack ← empty list',
  '  i ← last index of expression',
  '  WHILE i ≥ 0',
  '    IF expression[i] = ":" THEN',
  '      i ← i - 1',
  '    ELSE IF expression[i] = "?" THEN',
  '      condition ← expression[i - 1]',
  '      whenTrue ← POP(stack); whenFalse ← POP(stack)',
  '      PUSH whenTrue if condition = "T", else whenFalse',
  '      i ← i - 2',
  '    ELSE PUSH expression[i]; i ← i - 1',
  '  RETURN top of stack',
]

export const python = `def parse_ternary(expression):
    stack = []
    i = len(expression) - 1
    while i >= 0:
        if expression[i] == ':':
            i -= 1
        elif expression[i] == '?':
            condition = expression[i - 1]
            when_true = stack.pop()
            when_false = stack.pop()
            stack.append(when_true if condition == 'T' else when_false)
            i -= 2
        else:
            stack.append(expression[i])
            i -= 1
    return stack[-1]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 11, 11: 12, 12: 14, 13: 16 }
