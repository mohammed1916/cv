// Longest valid parentheses: a stack holds the index just before the current candidate span.
// A closing bracket that pops the base index measures the span from the new top; an empty stack
// means the bracket is unmatched, so it becomes the new base.

export const phases = [
  { id: 'init', label: 'Start stack', description: 'Push the sentinel -1 as the base index and set the best length to 0.' },
  { id: 'check', label: 'Read bracket', description: 'Look at s[i]: an opening bracket is pushed, a closing bracket is matched.' },
  { id: 'push_open', label: 'Push open', description: 'Push the index of the opening bracket so a later match can measure from it.' },
  { id: 'check_close', label: 'Closing bracket', description: 'A closing bracket tries to match the most recent unmatched opening bracket.' },
  { id: 'pop', label: 'Pop match', description: 'Remove the top index: it is matched with the closing bracket at i.' },
  { id: 'stack_empty', label: 'Stack empty', description: 'Nothing is left to match, so the closing bracket is unmatched and becomes the new base.' },
  { id: 'push_current', label: 'New base', description: 'Push i as the boundary that later valid spans measure from.' },
  { id: 'calculate_len', label: 'Measure span', description: 'The span between the top index and i is valid; keep the longest one.' },
  { id: 'done', label: 'Return', description: 'Return the longest valid length.' },
]

// Visual limit (labelled): the view shows at most 60 characters. The solver itself has no such limit.
const VISUAL_MAX = 60

export function parseInput(text) {
  let s = String(text ?? '').trim()
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1)
  if (!/^[()]*$/.test(s)) throw new Error('Use only the characters ( and ).')
  if (s.length > VISUAL_MAX) throw new Error(`Visual limit: at most ${VISUAL_MAX} characters in this view.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const stack = [-1]
  let maxLen = 0
  // Each frame is a snapshot: the stack and best length are copied at the moment of the step.
  const why = {
    init: 'The stack starts with -1 so the first valid span can be measured from the string start.',
    check: 'An opening bracket always waits on the stack for a later match.',
    push_open: 'Its index is saved so a matching closing bracket can measure the span back to it.',
    check_close: 'A closing bracket must pair with the most recent unmatched opening bracket.',
    pop: 'Popping removes the index of the opening bracket that this closing bracket matches.',
    stack_empty: 'With nothing to match, the closing bracket cannot start or extend a valid span.',
    push_current: 'This index becomes the base, so later valid spans are measured from it.',
    calculate_len: 'The span from the remaining top to this closing bracket is valid, so compare it with the best.',
    done: 'The best valid length seen across the whole string is the answer.',
  }
  const emit = (phase, activeLine, message, extra = {}) => frames.push({
    phase, activeLine, message, s,
    why: why[phase], compare: null,
    charIdx: -1, poppedVal: null, currentLen: null,
    ...extra,
    stack: [...stack], maxLen,
  })

  emit('init', 2, 'Start with the sentinel -1 on the stack: it is the base before the string.')
  emit('init', 3, 'The best valid length so far is 0.')
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === '(') {
      emit('check', 5, `Index ${i} is '(': an opening bracket.`, { charIdx: i })
      stack.push(i)
      emit('push_open', 6, `Push ${i}. Stack is [${stack.join(', ')}].`, { charIdx: i })
    } else {
      emit('check_close', 7, `Index ${i} is ')': try to match the most recent unmatched '('.`, { charIdx: i })
      const popped = stack.pop()
      emit('pop', 8, `Pop ${popped}. Stack is [${stack.join(', ')}].`, { charIdx: i, poppedVal: popped })
      if (stack.length === 0) {
        emit('stack_empty', 9, `Stack is empty: ')' at ${i} is unmatched.`, { charIdx: i, poppedVal: popped })
        stack.push(i)
        emit('push_current', 10, `Push ${i} as the new base. Stack is [${stack.join(', ')}].`, { charIdx: i, poppedVal: popped })
      } else {
        const currentLen = i - stack[stack.length - 1]
        const bestBefore = maxLen
        maxLen = Math.max(maxLen, currentLen)
        emit('calculate_len', 12, `Span = ${i} - ${stack[stack.length - 1]} = ${currentLen}. Best is ${maxLen}.`, {
          charIdx: i, poppedVal: popped, currentLen,
          compare: { left: { label: 'Span', value: currentLen }, right: { label: 'Best so far', value: bestBefore }, op: currentLen > bestBefore ? '>' : '<=', verdict: currentLen > bestBefore ? 'Longer, so it becomes the best.' : 'Not longer, so the best stays.' },
        })
      }
    }
  }
  emit('done', 13, `Return ${maxLen}.`)
  return { input: s, result: maxLen, frames }
}

// Pseudocode is written with the same line structure as the Python below, so the mapping is identity.
export const code = [
  'def longestValidParentheses(s):',
  '    stack = [-1]',
  '    max_len = 0',
  '    for i in range(len(s)):',
  "        if s[i] == '(':",
  '            stack.append(i)',
  '        else:',
  '            stack.pop()',
  '            if not stack:',
  '                stack.append(i)',
  '            else:',
  '                max_len = max(max_len, i - stack[-1])',
  '    return max_len',
]

export const python = code.join('\n')

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13 }
