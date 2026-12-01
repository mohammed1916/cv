// Stack of open groups: each '[' saves the count and text built so far,
// and each ']' repeats the inner text and appends it to the saved prefix.

export const phases = [
  { id: 'start', label: 'Start', description: 'Empty text, count 0, and an empty stack of open groups.' },
  { id: 'digit', label: 'Read digit', description: 'Digits build the multi-digit count for the next group.' },
  { id: 'open', label: 'Open group', description: 'Save the count and text so far, then start a fresh inner text.' },
  { id: 'close', label: 'Close group', description: 'Pop the saved count and prefix, repeat the inner text, and append it to the prefix.' },
  { id: 'letter', label: 'Append letter', description: 'A letter is appended to the current text.' },
  { id: 'done', label: 'Done', description: 'The stack is empty and the current text is the decoded string.' },
]

// Official constraints (unverified against local raw statement): 1 <= s.length <= 30, lowercase letters,
// digits, brackets; the encoding is well formed and each repeat count is at least 1.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length < 1 || s.length > 30) throw new Error('The string must have between 1 and 30 characters.')
  if (!/^[a-z0-9[\]]*$/.test(s)) throw new Error('Use only lowercase letters, digits, "[" and "]".')
  let depth = 0
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch === '[') {
      if (!/\d/.test(s[i - 1] ?? '')) throw new Error(`The "[" at position ${i} needs a repeat count before it.`)
      depth += 1
    } else if (ch === ']') {
      depth -= 1
      if (depth < 0) throw new Error(`The "]" at position ${i} has no matching "[".`)
    }
  }
  if (depth !== 0) throw new Error('Some "[" has no matching "]".')
  return s
}

export function buildTrace(s) {
  const frames = []
  const stack = []
  let current = ''
  let count = 0
  const emit = (phase, activeLine, index, ch, message, why) => frames.push({
    phase, activeLine, index, ch: ch ?? null, current, count,
    stack: stack.map(entry => ({ ...entry })), message, why,
  })

  emit('start', 3, -1, null, `Start with s = "${s}", current = "", count = 0.`,
    `Nothing has been read yet, so the decoded text is empty, no count is pending, and no group is open. The stack is empty.`)
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (ch >= '0' && ch <= '9') {
      count = count * 10 + Number(ch)
      emit('digit', 5, i, ch, `Digit '${ch}': count is now ${count}.`,
        `'${ch}' is a digit, so the pending repeat count becomes ${count}. Digits that arrive in a row form one number, so a count like 12 is built as 1 then 12.`)
    } else if (ch === '[') {
      stack.push({ count, prefix: current })
      emit('open', 6, i, ch, `'[': push (count ${count}, text "${current}"), then start an empty inner text.`,
        `'[' opens a group that repeats what is inside it ${count} time(s). The text "${current}" and count ${count} are pushed so they can be restored at the matching ']'.`)
      current = ''
      count = 0
    } else if (ch === ']') {
      const { count: repeats, prefix } = stack.pop()
      const inner = current
      current = prefix + inner.repeat(repeats)
      emit('close', 7, i, ch, `']': pop (count ${repeats}, prefix "${prefix}"). "${prefix}" + "${inner}" × ${repeats} = "${current}".`,
        `']' closes the innermost group. The inner text "${inner}" is repeated ${repeats} time(s) and joined to the saved prefix "${prefix}", giving "${current}". The stack now has ${stack.length} open group(s).`)
    } else {
      current += ch
      emit('letter', 8, i, ch, `Letter '${ch}': current is "${current}".`,
        `'${ch}' is a letter, not a digit or bracket, so it is plain text at the current depth. It is appended to the inner text, which is now "${current}".`)
    }
  }

  emit('done', 9, s.length, null, `Done. Decoded string: "${current}".`,
    `The loop stops here because every character of s has been read. The stack has ${stack.length} open group(s), so nothing is left unclosed, and the decoded text is "${current}".`)
  return { input: s, result: current, frames }
}

export const code = [
  'FUNCTION decodeString(s)',
  '  stack ← empty list of (count, prefix) pairs',
  '  current ← ""; count ← 0',
  '  FOR EACH ch IN s',
  '    IF ch is a digit THEN count ← count × 10 + digit',
  '    ELSE IF ch = "[" THEN PUSH (count, current); current ← ""; count ← 0',
  '    ELSE IF ch = "]" THEN (k, prefix) ← POP; current ← prefix + current × k',
  '    ELSE current ← current + ch',
  '  RETURN current',
]

export const python = `def decode_string(s):
    stack = []
    current = ''
    count = 0
    for ch in s:
        if ch.isdigit():
            count = count * 10 + int(ch)
        elif ch == '[':
            stack.append((count, current))
            current = ''
            count = 0
        elif ch == ']':
            k, prefix = stack.pop()
            current = prefix + current * k
        else:
            current += ch
    return current`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8, 7: 12, 8: 15, 9: 17 }
