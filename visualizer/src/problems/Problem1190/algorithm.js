export const phases = [
  { id: 'start', label: 'Read string', description: 'Start at the left end, walking to the right.' },
  { id: 'pair', label: 'Pair brackets', description: 'Use a stack to match every opening bracket with its closing bracket.' },
  { id: 'letter', label: 'Write letter', description: 'A letter is written in the current direction.' },
  { id: 'jump', label: 'Jump and turn', description: 'A bracket jumps to its partner and reverses the walking direction, which reverses that group.' },
  { id: 'done', label: 'Result', description: 'The letters written during the walk form the answer.' },
]

export function parseInput(text) {
  const data = JSON.parse(text)
  const s = data?.s
  if (typeof s !== 'string' || s.length < 1 || s.length > 2000) throw new Error('s must be a string of 1 to 2000 characters.')
  if (!/^[a-z()]+$/.test(s)) throw new Error('Use lowercase letters and parentheses only.')
  let depth = 0
  for (const ch of s) {
    if (ch === '(') depth++
    else if (ch === ')' && --depth < 0) throw new Error('A closing bracket has no matching opening bracket.')
  }
  if (depth !== 0) throw new Error('Every opening bracket needs a closing bracket.')
  return { s }
}

export function buildTrace({ s }) {
  const n = s.length
  const partner = Array(n).fill(-1)
  const frames = []
  const stack = []
  const snap = extra => ({ s, partner: [...partner], ...extra })

  frames.push({ phase: 'start', activeLine: 3, pythonLine: 2, why: 'The walk starts at position 0 moving right. Bracket pairs are found first, so every jump during the walk already knows its target.', message: 'Start at position 0, walking right. The output is empty.', snapshot: snap({ index: 0, direction: 1, out: '', pointer: 0 }) })
  for (let i = 0; i < n; i++) {
    if (s[i] === '(') stack.push(i)
    else if (s[i] === ')') {
      const j = stack.pop()
      partner[i] = j
      partner[j] = i
      frames.push({ phase: 'pair', activeLine: 8, pythonLine: 8,
        why: `The closing bracket at ${i} pairs with the opening bracket at ${j}. Saving both positions lets the walk jump across this group later.`,
        compare: { left: { label: 'opening position', value: j }, right: { label: 'closing position', value: i }, op: '<', verdict: 'The opening bracket comes first, as expected.' },
        message: `The closing bracket at ${i} matches the opening bracket at ${j}. Their positions are linked.`, snapshot: snap({ index: i, direction: 1, out: '', pointer: -1 }) })
    }
  }

  const out = []
  let i = 0
  let step = 1
  while (i >= 0 && i < n) {
    if (s[i] === '(' || s[i] === ')') {
      const to = partner[i]
      step = -step
      frames.push({ phase: 'jump', activeLine: 18, pythonLine: 13,
        why: `Position ${i} is a bracket, so the walk leaves this end and lands on its partner at ${to}. The direction flips, which reverses the group between them.`,
        message: `Bracket at ${i} jumps to its partner at ${to} and the direction flips to ${step > 0 ? 'right' : 'left'}.`, snapshot: snap({ index: i, direction: step, out: out.join(''), pointer: to }) })
      i = to
    } else {
      out.push(s[i])
      frames.push({ phase: 'letter', activeLine: 21, pythonLine: 16,
        why: `Position ${i} holds the letter ${s[i]}. It is written in the current ${step > 0 ? 'right' : 'left'} direction, so the output grows to ${out.join('')}.`,
        message: `Write ${s[i]} from position ${i}. Output so far: ${out.join('')}.`, snapshot: snap({ index: i, direction: step, out: out.join(''), pointer: i }) })
    }
    i += step
  }
  const result = out.join('')
  frames.push({ phase: 'done', activeLine: 25, pythonLine: 18,
    why: 'The loop stops here because the walk has moved past one end of the string. Each letter was written once, in its final order.', message: `The walk is complete. The answer is ${result || 'empty'}.`, snapshot: snap({ index: -1, direction: step, out: result, pointer: -1 }) })
  return { input: { s }, result, frames }
}

export const code = `function reverseParentheses(s) {
  const n = s.length
  const partner = Array(n).fill(-1)
  const stack = []
  for (let i = 0; i < n; i++) {
    if (s[i] === '(') stack.push(i)
    else if (s[i] === ')') {
      const j = stack.pop()
      partner[i] = j
      partner[j] = i
    }
  }
  const out = []
  let i = 0
  let step = 1
  while (i >= 0 && i < n) {
    if (s[i] === '(' || s[i] === ')') {
      i = partner[i]
      step = -step
    } else {
      out.push(s[i])
    }
    i += step
  }
  return out.join('')
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def reverse_in_parentheses(s):
    partner = [0] * len(s)
    stack = []
    for i, ch in enumerate(s):
        if ch == '(':
            stack.append(i)
        elif ch == ')':
            j = stack.pop()
            partner[i], partner[j] = j, i
    out, i, step = [], 0, 1
    while 0 <= i < len(s):
        if s[i] in '()':
            i = partner[i]
            step = -step
        else:
            out.append(s[i])
        i += step
    return ''.join(out)`

export const pythonLineMap = { 1: 2, 2: 8, 3: 2, 4: 4, 5: 5, 6: 13, 7: 16, 8: 8, 9: 18 }
