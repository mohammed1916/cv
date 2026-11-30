// Stack matching. Each opener is pushed; each closer must match the top of the stack, which is
// then popped. The string is valid when every opener was matched by the end.

const CLOSER_TO_OPENER = { ')': '(', ']': '[', '}': '{' }

export const phases = [
  { id: 'init', label: 'Empty stack', description: 'Start with an empty stack and the closer-to-opener pairs.' },
  { id: 'check', label: 'Read character', description: 'Look at the next character of the string.' },
  { id: 'is_closing', label: 'Closer?', description: 'A closing bracket must match the most recent unmatched opener.' },
  { id: 'match', label: 'Top matches', description: 'The stack top is the opener this closer needs, so the pair is complete.' },
  { id: 'pop', label: 'Pop pair', description: 'Remove the matched opener from the stack.' },
  { id: 'is_opening', label: 'Opener?', description: 'An opening bracket waits on the stack for its closer.' },
  { id: 'push', label: 'Push opener', description: 'Push the opener onto the stack.' },
  { id: 'invalid', label: 'Invalid', description: 'Either a closer had no matching opener on top, or openers remain at the end.' },
  { id: 'valid', label: 'Valid', description: 'Every character was matched and the stack is empty.' },
]

// Official constraints: 1 <= length <= 10^4, using only ( ) [ ] { }. An empty string is accepted
// as a boundary case for the visual. The visual trace is limited to 200 characters (visual limit,
// not an official constraint) because every frame stores a copy of the stack.
export const VISUAL_LENGTH_LIMIT = 200

export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (s.length > 10000) throw new Error('The official limit is 10^4 characters.')
  if (!/^[()[\]{}]*$/.test(s)) throw new Error('Use only the characters ( ) [ ] { }.')
  if (s.length > VISUAL_LENGTH_LIMIT) throw new Error(`Visual limit: the step-by-step trace shows at most ${VISUAL_LENGTH_LIMIT} characters. The solver itself accepts up to 10^4.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const stack = []
  const push = fields => frames.push({ i: -1, char: null, stack: [...stack], popped: [], expected: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'Matching needs memory of unmatched openers, so a stack starts empty.', message: 'Start with an empty stack.' })
  push({ phase: 'init', activeLine: 3, why: 'A lookup table tells each closer which opener it must pair with.', message: 'Each closer maps to the opener it must match: ) with (, ] with [, } with {.' })
  for (let i = 0; i < s.length; i++) {
    const char = s[i]
    push({ phase: 'check', i, char, activeLine: 4, why: 'Brackets must be checked in order, so the next character is read.', message: `Read position ${i}: '${char}'.` })
    if (char in CLOSER_TO_OPENER) {
      const expected = CLOSER_TO_OPENER[char]
      push({ phase: 'is_closing', i, char, expected, activeLine: 5, why: 'A closer can only be valid if the newest unmatched opener is its partner.', compare: { left: { label: 'Stack top', value: stack.at(-1) ?? 'empty' }, right: { label: 'Needed opener', value: expected }, op: stack.at(-1) === expected ? '=' : '≠', verdict: stack.at(-1) === expected ? 'They match, so the pair closes.' : 'They differ, so the string is invalid.' }, message: `'${char}' is a closer, so it needs '${expected}' on top of the stack.` })
      const top = stack.at(-1)
      if (top === undefined || top !== expected) {
        push({
          phase: 'invalid', i, char, expected, activeLine: 6, why: 'A closer with no matching opener on top means the brackets cannot be paired.', compare: { left: { label: 'Stack top', value: top ?? 'empty' }, right: { label: 'Needed opener', value: expected }, op: '≠', verdict: 'No match, so the answer is false.' },
          message: top === undefined ? `The stack is empty, so '${char}' has nothing to match. Return false.` : `The stack top is '${top}', not '${expected}'. Return false.`,
        })
        return { input: s, result: false, frames }
      }
      push({ phase: 'match', i, char, expected, activeLine: 6, why: 'The stack top equals the needed opener, so this closer can be matched.', compare: { left: { label: 'Stack top', value: top }, right: { label: 'Needed opener', value: expected }, op: '=', verdict: 'Equal, so the pair is valid.' }, message: `The stack top '${top}' matches '${char}'.` })
      stack.pop()
      push({ phase: 'pop', i, char, expected, popped: [{ name: 'top', value: top }], activeLine: 7, why: 'The matched opener has done its job, so it leaves the stack.', message: `Pop '${top}'. The pair is closed.` })
    } else {
      push({ phase: 'is_opening', i, char, activeLine: 8, why: 'A character that is not a closer must be an opener, so it has to wait for its closer.', message: `'${char}' is an opener, so it waits for its closer.` })
      stack.push(char)
      push({ phase: 'push', i, char, activeLine: 9, why: 'The opener goes on top, so it is the first one the next closer will meet.', message: `Push '${char}' onto the stack.` })
    }
  }
  const valid = stack.length === 0
  push({
    phase: valid ? 'valid' : 'invalid', i: s.length, activeLine: 10,
    why: 'All characters are read, so the stack must be empty for every opener to be matched.',
    message: valid ? 'Every opener was matched and the stack is empty. Return true.' : `${stack.length} opener${stack.length === 1 ? '' : 's'} still open on the stack. Return false.`,
  })
  return { input: s, result: valid, frames }
}

export const code = [
  'FUNCTION isValid(s)',
  '  stack ← empty list',
  '  pairs ← {")": "(", "]": "[", "}": "{"}',
  '  FOR EACH char IN s',
  '    IF char is a closer THEN',
  '      IF stack is empty OR top(stack) ≠ pairs[char] THEN RETURN false',
  '      pop(stack)',
  '    ELSE',
  '      push(stack, char)',
  '  RETURN stack is empty',
]

export const python = `def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for char in s:
        if char in pairs:
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
        else:
            stack.append(char)
    return len(stack) == 0`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9, 9: 10, 10: 11 }
