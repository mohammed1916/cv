export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || typeof data.s !== 'string') throw new Error('Use an object with a string s, for example {"s":"aabcbc"}.')
  if (data.s.length < 1 || data.s.length > 20) throw new Error('s must have 1 to 20 characters.')
  if (![...data.s].every(ch => 'abc'.includes(ch))) throw new Error('s may contain only the letters a, b and c.')
  return { s: data.s }
}

export function buildTrace(input) {
  const { s } = input
  const frames = []
  const stack = []
  frames.push({ phase: 'start', activeLine: L('set stack to empty'), pythonLine: P('stack = []'), cursor: -1, consumed: 0, stack: [], removed: [], result: null, why: 'We push each letter and repeat until the word ends. Whenever the top three letters form abc they are removed. We need a stack to hold letters that might still form abc.', compare: null, message: 'Start with an empty stack. Each letter is pushed, and whenever the top three form abc they are removed.' })
  for (let i = 0; i < s.length; i++) {
    stack.push(s[i])
    frames.push({ phase: 'push', activeLine: L('push ch onto the stack'), pythonLine: P('stack.append(ch)'), cursor: i, consumed: i + 1, stack: [...stack], removed: [], result: null, why: `Pushing ${s[i]} at index ${i} puts it on top, so the newest letters are checked first. The stack now holds ${stack.length} letter${stack.length === 1 ? '' : 's'}.`, compare: { left: { label: 'Letters on stack', value: stack.length }, right: { label: 'Needed for abc', value: 3 }, op: '>=', verdict: stack.length >= 3 ? 'Enough letters, so check the top three.' : 'Too few letters to form abc yet.' }, message: `Push ${s[i]}. Stack is ${stack.join('') || 'empty'}.` })
    if (stack.length >= 3 && stack.slice(-3).join('') === 'abc') {
      const removed = stack.splice(-3)
      frames.push({ phase: 'pop', activeLine: L('remove the top three letters'), pythonLine: P('del stack[-3:]'), cursor: i, consumed: i + 1, stack: [...stack], removed, result: null, why: 'The top three letters form abc, so this block is removed. The loop backtracks here: the letters below may now sit on top and form a new abc with later letters.', compare: { left: { label: 'Top three letters', value: removed.join('') }, right: { label: 'Target', value: 'abc' }, op: '===', verdict: 'They match, so remove them.' }, message: `The top three form abc, so remove them. Stack is ${stack.join('') || 'empty'}.` })
    }
  }
  const result = stack.length === 0
  frames.push({ phase: 'done', activeLine: L('return true when'), pythonLine: P('return not stack'), cursor: -1, consumed: s.length, stack: [...stack], removed: [], result, why: `The loop stops here because all ${s.length} letters have been read. ${stack.length ? 'Letters remain, so the word is invalid.' : 'The stack is empty, so the word is valid.'}`, compare: { left: { label: 'Letters left', value: stack.length }, right: { label: 'Empty stack', value: 0 }, op: '===', verdict: result ? 'Nothing is left, so the word is valid.' : 'Letters remain, so the word is invalid.' }, message: result ? 'The stack is empty, so the word is valid.' : `${stack.join('')} remains on the stack, so the word is invalid.` })
  return { input, result, frames }
}

export const code = `word is valid (s):
  set stack to empty
  for each letter ch in s:
    push ch onto the stack
    if the stack has at least 3 letters and its top three are a, b, c then
      remove the top three letters from the stack
  return true when the stack is empty`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def is_valid(s):
    stack = []
    for ch in s:
        stack.append(ch)
        if len(stack) >= 3 and stack[-3:] == ['a', 'b', 'c']:
            del stack[-3:]
    return not stack
`
