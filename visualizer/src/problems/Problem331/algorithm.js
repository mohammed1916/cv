// Slot counting. A complete preorder needs one open slot for the root. Each token fills one slot.
// A non-null token then opens two child slots. The serialization is valid when no token finds an empty slot
// and no slots remain at the end.

export const phases = [
  { id: 'init', label: 'Start', description: 'Split the input into tokens. Start with one open slot for the root.' },
  { id: 'consume', label: 'Fill a slot', description: 'Each token fills one open slot, so the slot count drops by one.' },
  { id: 'invalid', label: 'No slot left', description: 'The token needed a slot that did not exist, so the serialization is invalid.' },
  { id: 'null', label: 'Null token', description: 'A "#" opens no child slots. The count stays where it is.' },
  { id: 'node', label: 'Value node', description: 'A value node opens two child slots, for its left and right children.' },
  { id: 'done', label: 'Complete', description: 'Valid only if every token was placed and no slot is left open.' },
]

// Official constraints (checked against the local statement copy): 1 <= length <= 10^4 tokens,
// tokens are integers in [0, 100] or "#", separated by commas.
export function parseInput(text) {
  const raw = String(text ?? '').trim().replace(/^"(.*)"$/, '$1').trim()
  if (!raw) throw new Error('Enter a comma-separated preorder string, e.g. 9,3,4,#,#,1,#,#,2,#,6,#,#')
  const tokens = raw.split(',').map(token => token.trim())
  if (tokens.length > 10000) throw new Error('The preorder may have at most 10000 tokens.')
  for (const token of tokens) {
    if (token === '#') continue
    if (!/^\d+$/.test(token) || Number(token) > 100) throw new Error(`Invalid token "${token}": use integers from 0 to 100, or "#".`)
  }
  return { tokens }
}

export function buildTrace(input) {
  const { tokens } = input
  const frames = []
  let slots = 1
  const push = fields => frames.push({ slots, tokenIndex: -1, valid: null, ...fields })

  push({ phase: 'init', activeLine: 3, why: 'We fill one open slot per token and repeat until the tokens run out or a slot is missing. The root starts with one open slot.', compare: null, message: `Split into ${tokens.length} token${tokens.length === 1 ? '' : 's'}. Start with slots = 1 for the root.` })

  let failIndex = -1
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    slots -= 1
    push({ phase: 'consume', activeLine: 5, tokenIndex: i, why: `"${token}" needs one open slot. Taking it leaves ${slots} slot(s) for the rest of the listing.`, compare: { left: { label: 'Open slots after filling', value: slots }, right: { label: 'Minimum', value: 0 }, op: slots >= 0 ? '>=' : '<', verdict: slots >= 0 ? 'Enough slots, so keep reading.' : 'Not enough slots.' }, message: `Token "${token}" fills one open slot: slots = ${slots}.` })
    if (slots < 0) {
      failIndex = i
      push({ phase: 'invalid', activeLine: 6, tokenIndex: i, valid: false, why: `The loop stops here because slots is ${slots}: "${token}" needed a slot that was not there, so the listing cannot be one tree.`, compare: { left: { label: 'Open slots', value: slots }, right: { label: 'Minimum', value: 0 }, op: '<', verdict: 'Below zero, so return False.' }, message: `slots < 0 at "${token}": no open slot is left for it. Return False.` })
      break
    }
    if (token === '#') {
      push({ phase: 'null', activeLine: 7, tokenIndex: i, why: `"#" is a missing child, so it opens no slots. The count stays at ${slots}.`, compare: null, message: `"#" is a null child: it opens no slots. slots stays at ${slots}.` })
    } else {
      slots += 2
      push({ phase: 'node', activeLine: 8, tokenIndex: i, why: `"${token}" is a value with two child positions, so it opens two slots. The count rises to ${slots}.`, compare: null, message: `Value "${token}" opens two child slots: slots = ${slots}.` })
    }
  }

  const valid = failIndex === -1 && slots === 0
  let message
  if (failIndex !== -1) message = 'INVALID: the tree ran out of open slots before every token was placed.'
  else if (valid) message = 'VALID: every token was placed and slots = 0, so this is a well-formed preorder.'
  else message = `INVALID: all tokens were read, but slots = ${slots} is not 0, so some child slots are unfilled.`
  push({ phase: 'done', activeLine: 9, tokenIndex: failIndex === -1 ? tokens.length - 1 : failIndex, valid, why: failIndex === -1 ? 'Every token found a slot. The last check is whether any slot is still open.' : 'The loop already stopped at a missing slot, so the answer is False.', compare: { left: { label: 'Open slots at end', value: slots }, right: { label: 'Required', value: 0 }, op: '=', verdict: valid ? 'Equal, so VALID.' : 'Not equal, so INVALID.' }, message })
  return { input, result: valid, frames }
}

export const code = [
  'FUNCTION isValidSerialization(preorder)',
  '  nodes ← split(preorder, ",")',
  '  slots ← 1',
  '  FOR EACH node IN nodes',
  '    slots ← slots − 1',
  '    IF slots < 0 THEN RETURN False',
  '    IF node ≠ "#" THEN',
  '      slots ← slots + 2',
  '  RETURN slots = 0',
]

export const python = `def is_valid_serialization(preorder):
    nodes = preorder.split(",")
    slots = 1
    for node in nodes:
        slots -= 1
        if slots < 0:
            return False
        if node != "#":
            slots += 2
    return slots == 0`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 9, 9: 10 }
// Pseudocode line 7 is the non-null test: it highlights Python line 8 ("if node != ...").
