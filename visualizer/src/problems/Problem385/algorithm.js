// Iterative stack parser: '[' opens a list, digits and '-' build a number, ',' and ']' close a value.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty stack and no number being read.' },
  { id: 'open', label: 'Open list', description: 'A "[" pushes a new empty list; it becomes the list that receives values.' },
  { id: 'number', label: 'Read number', description: 'Digits and a leading "-" extend the number being read.' },
  { id: 'add', label: 'Add value', description: 'A "," or "]" stores the pending number in the list on top of the stack.' },
  { id: 'close', label: 'Close list', description: 'A "]" pops its list; it becomes a value of the list below, or the answer if the stack is empty.' },
  { id: 'complete', label: 'Complete', description: 'Return the parsed integer or list.' },
]

// Official constraints (verified against local reference): 1 <= length <= 5*10^4, digits, '[', ']', '-' and ',' only,
// a well-formed serialization, and values in [-10^6, 10^6].
// Visual limit: the token strip is shown for at most 120 characters (labelled; the solver itself is not limited).
const VISUAL_LIMIT = 120

export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length === 0) throw new Error('Enter a serialized integer or nested list.')
  if (!/^[-0-9,[\]]+$/.test(s)) throw new Error('Use only digits, "[", "]", "," and "-".')
  let value
  try {
    value = JSON.parse(s)
  } catch {
    throw new Error('The text is not a well-formed nested list or integer.')
  }
  if (typeof value !== 'number' && !Array.isArray(value)) throw new Error('The input must be an integer or a list.')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} characters.`)
  return s
}

const clone = value => JSON.parse(JSON.stringify(value))

export function buildTrace(s) {
  const frames = []
  const stack = []
  let pending = ''
  let result = null
  const push = fields => frames.push({
    index: -1, ch: null, stack: clone(stack), pending: pending === '' ? null : pending,
    result: clone(result), why: '', compare: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: 'We do this step and repeat it, reading one character at a time, until the whole text is consumed. Each "[" opens a list, each closing "]" finishes one, and the stack keeps the lists that are still open. The stack is empty and no number is pending.',
    message: 'Empty stack, no pending number.' })
  for (let index = 0; index < s.length; index++) {
    const ch = s[index]
    if (ch === '[') {
      stack.push([])
      push({ phase: 'open', activeLine: 4, index, ch,
        why: `Character ${index} is "[", so a new empty list opens. It is pushed on top of the stack, which now holds ${stack.length} open list${stack.length === 1 ? '' : 's'}, so the nesting depth is ${stack.length}.`,
        message: `"[" pushes a new list (depth ${stack.length}).` })
    } else if (ch === '-' || (ch >= '0' && ch <= '9')) {
      pending += ch
      push({ phase: 'number', activeLine: 5, index, ch,
        why: `Character ${index} is "${ch}", which is part of a number. It is added to the pending text, which now reads "${pending}". The number is not stored until a "," or "]" ends it.`,
        message: `Number so far: "${pending}".` })
    } else if (ch === ',' || ch === ']') {
      if (pending !== '') {
        stack[stack.length - 1].push(Number(pending))
        const added = pending
        pending = ''
        push({ phase: 'add', activeLine: 7, index, ch,
          why: `Character ${index} is "${ch}", which ends the pending number. ${added} is stored in the list on top of the stack, and the pending text is cleared.`,
          message: `Add ${added} to the list on top.` })
      }
      if (ch === ']') {
        const finished = stack.pop()
        if (stack.length === 0) result = finished
        else stack[stack.length - 1].push(finished)
        const depth = stack.length
        push({ phase: 'close', activeLine: 8, index, ch,
          why: depth === 0
            ? `Character ${index} is "]", which closes the outermost list. We pop it, the stack is now empty, so the loop stops here and this list is the answer.`
            : `Character ${index} is "]", which closes the innermost open list. We pop it and backtrack: it is added as a value of the list below, which is now on top at depth ${depth}.`,
          compare: { left: { label: 'Open lists left', value: depth }, right: { label: 'Outermost', value: 0 }, op: depth === 0 ? '=' : '>', verdict: depth === 0 ? 'Empty, so this list is the answer.' : 'Still open, so keep reading.' },
          message: depth === 0 ? 'Stack empty: this list is the answer.' : `Close the list and add it to depth ${depth}.` })
      }
    }
  }

  if (pending !== '') {
    result = Number(pending)
    push({ phase: 'complete', activeLine: 9, result,
      why: `The text ends with a pending number, so the input is a single integer. The loop stops at the end of the text, and we return ${result}.`,
      message: `A bare integer: return ${result}.` })
    return { input: s, result, frames }
  }
  push({ phase: 'complete', activeLine: 10, result,
    why: 'The loop stops here because the text has no characters left and no number is pending. The stack is empty, so the answer is the outermost list that was built.',
    message: 'Return the parsed list.' })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION deserialize(s)',
  '  stack ← empty; pending ← none; result ← none',
  '  FOR EACH ch IN s',
  '    IF ch = "[" THEN push a new empty list',
  '    ELSE IF ch is "-" or a digit THEN append ch to pending',
  '    ELSE IF ch is "," or "]" THEN',
  '      IF pending exists THEN add integer(pending) to top list; clear pending',
  '      IF ch = "]" THEN pop; if stack empty set result, else add it to new top',
  '  IF pending exists THEN RETURN integer(pending)',
  '  RETURN result',
]

export const python = `def deserialize(s):
    stack = []
    pending = ''
    result = None
    for ch in s:
        if ch == '[':
            stack.append([])
        elif ch == '-' or ch.isdigit():
            pending += ch
        elif ch == ',' or ch == ']':
            if pending:
                stack[-1].append(int(pending))
                pending = ''
            if ch == ']':
                done = stack.pop()
                if not stack:
                    result = done
                else:
                    stack[-1].append(done)
    if pending:
        return int(pending)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 4, 3: 5, 4: 7, 5: 9, 6: 10, 7: 12, 8: 15, 9: 21, 10: 22 }
