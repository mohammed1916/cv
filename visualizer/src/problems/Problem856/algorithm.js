export function parseInput(text) {
  const s = JSON.parse(text)
  if (typeof s !== 'string' || s.length < 2 || s.length > 50 || !/^[()]+$/.test(s)) throw new Error('Enter a JSON string of 2–50 parentheses.')
  let depth = 0
  for (const ch of s) {
    depth += ch === '(' ? 1 : -1
    if (depth < 0) throw new Error('Parentheses must be balanced.')
  }
  if (depth !== 0) throw new Error('Parentheses must be balanced.')
  return s
}

const JS_LINES = [
  'function scoreOfParentheses(s) {',
  '  const stack = [0] // stack[k] = score collected inside the k-th open pair',
  '  for (const ch of s) {',
  '    if (ch === \'(\') stack.push(0) // open a new pair with score 0',
  '    else {',
  '      const inside = stack.pop() // close the innermost pair',
  '      stack[stack.length - 1] += Math.max(2 * inside, 1) // "()" is 1; "(A)" doubles A',
  '    }',
  '  }',
  '  return stack[0] // the outer level holds the answer',
  '}',
]
const PY_LINES = [
  'def score_of_parentheses(s):',
  '    stack = [0]',
  '    for ch in s:',
  '        if ch == \'(\':',
  '            stack.append(0)',
  '        else:',
  '            inside = stack.pop()',
  '            stack[-1] += max(2 * inside, 1)',
  '    return stack[0]',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// A stack holds one running score per open pair. A closed pair "(A)" is worth twice A; the bare pair "()" is worth 1.
export function buildTrace(s) {
  const stack = [0]
  const frames = [{ phase: 'start', pos: -1, stack: [...stack], activeLine: L('const stack = [0]'), pythonLine: P('stack = [0]'), why: 'We do this step and repeat it for each character until the string ends. The outer level starts with score 0 because no pair has closed yet, so the stack holds one running score.', message: 'The outer level starts with score 0.' }]
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(0)
      frames.push({ phase: 'open', pos: i, stack: [...stack], activeLine: L("stack.push(0)"), pythonLine: P('stack.append(0)'), why: `The "(" at ${i} opens a new pair, so the stack gets one more level with score 0. The outer score waits until this pair closes.`, message: `"(" at ${i} opens a pair with score 0.` })
    } else {
      const inside = stack.pop()
      const add = Math.max(2 * inside, 1)
      stack[stack.length - 1] += add
      frames.push({ phase: inside === 0 ? 'bare' : 'nested', pos: i, stack: [...stack], inside, add, activeLine: L('const inside = stack.pop()'), pythonLine: P('inside = stack.pop()'),
        why: inside === 0
          ? `The ")" at ${i} closes the innermost pair, which is empty, so it is a bare "()". The pair is popped (backtrack to the outer level) and adds 1.`
          : `The ")" at ${i} closes a pair holding ${inside}. The pair is popped (backtrack to the outer level), and its doubled score ${add} is added there.`,
        compare: { left: { label: 'Twice the inside score', value: 2 * inside }, right: { label: 'Bare pair value', value: 1 }, op: 2 * inside > 1 ? '>' : '<', verdict: 2 * inside > 1 ? 'The doubled score wins, so the pair adds it.' : 'The bare value 1 wins, so the pair adds 1.' },
        message: inside === 0 ? `")" at ${i} closes "()": it adds 1 to the outer level.` : `")" at ${i} closes a pair holding ${inside}: it adds ${add} (twice ${inside}).` })
    }
  }
  const result = stack[0]
  frames.push({ phase: 'done', pos: s.length, stack: [...stack], result, activeLine: L('return stack[0]'), pythonLine: P('return stack[0]'), why: 'The loop stops here because every character has been read. Only the outer level is left on the stack, so its score is the answer.', message: `Score of the whole string: ${result}.` })
  return { input: s, result, frames }
}
