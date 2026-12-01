// Byte-by-byte check of the UTF-8 leading and continuation bit patterns.
// `remaining` counts continuation bytes still owed by the current character.

export const phases = [
  { id: 'start', label: 'Start', description: 'No multi-byte character is open, so remaining = 0.' },
  { id: 'loop', label: 'Read byte', description: 'Take the next byte and keep its low eight bits.' },
  { id: 'ascii', label: '1-byte', description: 'Top bit 0: a one-byte character. Nothing is pending.' },
  { id: 'lead', label: 'Lead byte', description: 'A lead byte announces how many continuation bytes must follow.' },
  { id: 'continuation', label: 'Continuation', description: 'While bytes are owed, each must start with 10.' },
  { id: 'decrement', label: 'Owed one fewer', description: 'A valid continuation reduces the number still owed.' },
  { id: 'invalid', label: 'Invalid', description: 'A byte broke the pattern, so the answer is false.' },
  { id: 'done', label: 'Done', description: 'Valid only if no character is left incomplete.' },
]

// Official constraints (unverified against local raw statement): 1 <= data.length <= 2 * 10^4, 0 <= data[i] <= 255.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let data
  if (raw.startsWith('[')) {
    try { data = JSON.parse(raw) } catch { throw new Error('Input must be a JSON array of integers.') }
  } else {
    data = raw.split(',').map(part => part.trim()).filter(part => part !== '').map(Number)
  }
  if (!Array.isArray(data)) throw new Error('Input must be an array.')
  if (data.length < 1 || data.length > 20000) throw new Error('The array must have between 1 and 20000 bytes.')
  if (data.some(value => !Number.isInteger(value) || value < 0 || value > 255)) {
    throw new Error('Each element must be an integer from 0 to 255.')
  }
  return data
}

const bitsOf = value => value.toString(2).padStart(8, '0')

export function buildTrace(data) {
  const frames = []
  let remaining = 0
  let characters = 0
  let status = 'running'
  const emit = (phase, activeLine, index, byte, message, why, compare = null) => frames.push({
    phase, activeLine, index, byte, bits: byte == null ? '' : bitsOf(byte),
    remaining, characters, status, message, why, compare,
  })

  emit('start', 2, -1, null, 'Start with remaining = 0 and no character open.',
    'Nothing is open yet, so remaining = 0. The next byte is read as the start of a new character.')
  for (let i = 0; i < data.length; i++) {
    const byte = data[i] & 0xff
    const bits = bitsOf(byte)
    emit('loop', 4, i, byte, `Byte ${i}: ${byte} = ${bits}.`,
      remaining === 0
        ? `Byte ${i} is ${bits}, and no character is open. Its top bits decide whether it starts a new character.`
        : `Byte ${i} is ${bits}, and ${remaining} continuation byte(s) are still owed. It must continue the open character.`)

    if (remaining === 0) {
      if (byte >> 7 === 0) {
        characters += 1
        emit('ascii', 6, i, byte, 'Top bit 0: a one-byte character, complete.',
          `The top bit of ${bits} is 0, so this is a one-byte character. Nothing is owed, so it is complete and the loop moves on.`,
          { left: { label: 'Top bit', value: 0 }, right: { label: 'Need for 1-byte', value: 0 }, op: '=', verdict: 'Matches, so it is a complete character.' })
        continue
      }
      const lead = byte >> 5 === 0b110 ? 2 : byte >> 4 === 0b1110 ? 3 : byte >> 3 === 0b11110 ? 4 : 0
      if (lead === 0) {
        status = 'invalid'
        emit('invalid', 10, i, byte, `${bits} is not a valid lead byte. Result: false.`,
          `${bits} matches none of the lead patterns 110xxxxx, 1110xxxx or 11110xxx, so no character can start with it. The loop stops here and the answer is false.`)
        return { input: data, result: false, frames }
      }
      remaining = lead - 1
      emit('lead', lead === 2 ? 7 : lead === 3 ? 8 : 9, i, byte,
        `A ${lead}-byte character starts here, so ${remaining} continuation byte(s) are owed.`,
        `${bits} starts a ${lead}-byte character, so the next ${remaining} byte(s) must each begin with 10 before the character is complete.`)
      continue
    }

    if (byte >> 6 !== 0b10) {
      status = 'invalid'
      emit('invalid', 12, i, byte, `${bits} does not start with 10 but a continuation was owed. Result: false.`,
        `A continuation was owed, but ${bits} does not start with 10. The character is broken, so the loop stops here and the answer is false.`)
      return { input: data, result: false, frames }
    }
    emit('continuation', 12, i, byte, `${bits} starts with 10: a valid continuation byte.`,
      `${bits} starts with 10, as a continuation byte must. It is used for the open character.`,
      { left: { label: 'Top two bits', value: bits.slice(0, 2) }, right: { label: 'Required', value: '10' }, op: '=', verdict: 'Matches, so the byte is accepted.' })
    remaining -= 1
    if (remaining === 0) characters += 1
    emit('decrement', 13, i, byte, remaining === 0
      ? 'That completes the character. Nothing is owed now.'
      : `${remaining} continuation byte(s) still owed.`,
      remaining === 0
        ? 'The last owed byte has arrived, so the character is complete and the next byte starts fresh.'
        : `One continuation byte has been used, leaving ${remaining} still owed. The next byte must also begin with 10.`)
  }

  const valid = remaining === 0
  status = valid ? 'valid' : 'invalid'
  emit('done', 14, data.length, null, valid
    ? `All bytes read, nothing owed. Result: true.`
    : `The input ends with ${remaining} continuation byte(s) still owed. Result: false.`,
    valid
      ? 'The loop stops here because every byte has been read. Nothing is owed, so every character is complete and the answer is true.'
      : `The loop stops here because every byte has been read, but ${remaining} continuation byte(s) are still owed. The input ends mid-character, so the answer is false.`)
  return { input: data, result: valid, frames }
}

export const code = [
  'FUNCTION validUtf8(data)',
  '  remaining ← 0',
  '  FOR EACH num IN data',
  '    byte ← num AND 0xFF',
  '    IF remaining = 0 THEN',
  '      IF top bit of byte is 0 THEN CONTINUE',
  '      ELSE IF top bits are 110 THEN remaining ← 1',
  '      ELSE IF top bits are 1110 THEN remaining ← 2',
  '      ELSE IF top bits are 11110 THEN remaining ← 3',
  '      ELSE RETURN false',
  '    ELSE',
  '      IF byte does not start with 10 THEN RETURN false',
  '      remaining ← remaining − 1',
  '  RETURN remaining = 0',
]

export const python = `def valid_utf8(data):
    remaining = 0
    for num in data:
        byte = num & 0xFF
        if remaining == 0:
            if byte >> 7 == 0:
                continue
            elif byte >> 5 == 0b110:
                remaining = 1
            elif byte >> 4 == 0b1110:
                remaining = 2
            elif byte >> 3 == 0b11110:
                remaining = 3
            else:
                return False
        else:
            if byte >> 6 != 0b10:
                return False
            remaining -= 1
    return remaining == 0`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 8, 8: 10, 9: 12, 10: 14, 11: 16, 12: 17, 13: 19, 14: 20 }
