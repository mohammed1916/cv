// Monotonic stack: keep the lexicographically smallest subsequence that uses each letter once.
// Official constraints (verified against local-reference/leetcode/raw): 1 <= s.length <= 10^4, lowercase letters only.

export const phases = [
  { id: 'init', label: 'Last positions', description: 'Record the final index of every letter so we know whether it appears again later.' },
  { id: 'scan', label: 'Next letter', description: 'Read the next letter from left to right.' },
  { id: 'skip', label: 'Already kept', description: 'This letter is already in the stack, so this copy is a duplicate to skip.' },
  { id: 'pop', label: 'Pop larger', description: 'The top letter is larger and appears again later, so removing it keeps the answer smaller.' },
  { id: 'push', label: 'Push letter', description: 'Push the letter; it is now the best choice so far.' },
  { id: 'done', label: 'Complete', description: 'The stack holds the answer.' },
]

export function parseInput(text) {
  let data
  try { data = JSON.parse(String(text ?? '')) } catch { throw new Error('Use { "s": "lowercase letters" }.') }
  if (typeof data?.s !== 'string' || !/^[a-z]+$/.test(data.s)) throw new Error('Use { "s": "lowercase letters" }.')
  if (data.s.length < 1 || data.s.length > 10000) throw new Error('s must have between 1 and 10000 letters.')
  return { s: data.s }
}

export function buildTrace({ s }) {
  const last = Object.fromEntries([...s].map((char, index) => [char, index]))
  const stack = []
  const used = new Set()
  const frames = []
  const push = fields => frames.push({ ...fields, s, last, stack: [...stack], used: [...used].sort(), index: fields.index ?? null })

  push({ phase: 'init', activeLine: 2, index: null, char: null, dropped: [], why: `We do this step and repeat it for each letter from left to right until the string ends. First we note the last position of each letter, so we know whether a popped letter will come back later.`, compare: null, message: 'Record the final position of every letter.' })
  push({ phase: 'init', activeLine: 3, index: null, char: null, dropped: [], why: 'The stack and the set of used letters start empty, so nothing is kept yet.', compare: null, message: 'Start with an empty stack and an empty set of letters in the stack.' })

  for (let index = 0; index < s.length; index += 1) {
    const char = s[index]
    push({ phase: 'scan', activeLine: 4, index, char, dropped: [], why: `We read '${char}' at position ${index}. Each letter is considered once, in order.`, compare: null, message: `Read '${char}' at position ${index}.` })
    if (used.has(char)) {
      push({ phase: 'skip', activeLine: 5, index, char, dropped: [], why: `'${char}' is already in the stack. A second copy would only make the answer longer, so this copy is skipped.`, compare: null, message: `'${char}' is already in the stack, so skip this copy.` })
      continue
    }
    while (stack.length && char < stack.at(-1) && index < last[stack.at(-1)]) {
      const removed = stack.pop()
      used.delete(removed)
      push({ phase: 'pop', activeLine: 7, index, char, dropped: [removed], why: `'${char}' is smaller than the top '${removed}', and '${removed}' appears again at position ${last[removed]}. Removing it now keeps the answer smaller, and it can return later.`, compare: { left: { label: 'Current letter', value: char }, right: { label: 'Stack top', value: removed }, op: '<', verdict: `'${char}' is smaller, and '${removed}' still appears later, so pop it.` }, message: `'${char}' is smaller than '${removed}', and '${removed}' appears again later, so pop '${removed}'.` })
    }
    stack.push(char)
    used.add(char)
    push({ phase: 'push', activeLine: 8, index, char, dropped: [], why: `Nothing left on the stack can be removed for '${char}', so it is pushed. The best prefix so far is "${stack.join('')}".`, compare: null, message: `Push '${char}'. The stack is now "${stack.join('')}".` })
  }

  const result = stack.join('')
  push({ phase: 'done', activeLine: 9, index: null, char: null, dropped: [], why: `The loop stops here because every letter of s has been read. The stack "${result}" keeps one copy of each letter in the smallest order.`, compare: null, message: `Result: "${result}".` })
  return { input: { s }, result, frames }
}

export const code = [
  'FUNCTION removeDuplicateLetters(s)',
  '  last ← last index of each letter in s',
  '  stack ← empty; inStack ← empty set',
  '  FOR i, ch IN s',
  '    IF ch is in inStack THEN CONTINUE',
  '    WHILE stack is not empty AND ch < top AND top appears again after i',
  '      remove top from stack and inStack',
  '    push ch onto stack; add ch to inStack',
  '  RETURN the stack as a string',
]

export const python = `def remove_duplicate_letters(s):
    last = {c: i for i, c in enumerate(s)}
    stack = []
    used = set()
    for i, ch in enumerate(s):
        if ch in used:
            continue
        while stack and ch < stack[-1] and i < last[stack[-1]]:
            used.remove(stack.pop())
        stack.append(ch)
        used.add(ch)
    return "".join(stack)`

// Pseudocode line -> the Python line that carries the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 10, 9: 12 }
