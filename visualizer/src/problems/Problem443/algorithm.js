// Two pointers, in place: `read` scans each maximal run, `write` fills the compressed prefix.
// Official constraints (verified against the recovered statement): 1 <= chars.length <= 2000, and each
// entry is one letter, digit, or symbol. This visual accepts printable ASCII (33..126) and caps the
// array at VISUAL_LIMIT entries (a labelled visual limit); buildTrace itself has no size limit.
export const VISUAL_LIMIT = 64

export const phases = [
  { id: 'init', label: 'Start', description: 'Set write and read pointers to the start of the array.' },
  { id: 'start_group', label: 'Start run', description: 'Take the character at read as the current run character.' },
  { id: 'count_chars', label: 'Count run', description: 'Advance read while the character repeats, counting the run length.' },
  { id: 'write_char', label: 'Write character', description: 'Write the run character at the write pointer.' },
  { id: 'write_count', label: 'Write count', description: 'If the run is longer than one, write its digits after the character.' },
  { id: 'done', label: 'Complete', description: 'Return the new length; the compressed prefix is chars[0..length-1].' },
]

export function parseInput(text) {
  let chars
  try {
    chars = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter the characters as a JSON array, for example ["a","a","b"].')
  }
  if (!Array.isArray(chars) || !chars.every(c => typeof c === 'string' && c.length === 1 && c.charCodeAt(0) >= 33 && c.charCodeAt(0) <= 126)) {
    throw new Error('Each entry must be one printable character (no spaces).')
  }
  if (chars.length < 1) throw new Error('chars needs at least one entry.')
  if (chars.length > VISUAL_LIMIT) throw new Error(`The visual handles at most ${VISUAL_LIMIT} entries.`)
  return chars
}

export function buildTrace(input) {
  const chars = [...input]
  const n = chars.length
  const frames = []
  let write = 0
  let read = 0
  let ch = null
  let count = 0
  let runStart = 0
  const push = (phase, activeLine, message, why, compare = null) => frames.push({
    phase, activeLine, message, why, compare, chars: [...chars], read, write, ch, count, runStart,
  })

  push('init', 2, `Start: write = 0, read = 0 over ${n} entries.`,
    `We do this step and repeat it run by run until read reaches the end of the array. Each run is squashed into one character plus its count, written at the write pointer, which never passes the read pointer. Here both pointers start at 0.`)
  while (read < n) {
    runStart = read
    ch = chars[read]
    count = 0
    push('start_group', 4, `Run starts at index ${read} with '${ch}'.`,
      `Read is at index ${read} and holds '${ch}'. This starts a new run, so the count restarts at 0.`)
    while (read < n && chars[read] === ch) {
      read += 1
      count += 1
      push('count_chars', 7, `Run of '${ch}' has length ${count} so far.`,
        `The character at read is '${ch}', the same as the run, so the run grows to ${count}. Read moves on to index ${read}.`)
    }
    chars[write] = ch
    write += 1
    push('write_char', 8, `Write '${ch}' at index ${write - 1}.`,
      `The run ended because it hit ${read >= n ? 'the end of the array' : 'a different character'}. Write the run character '${ch}' at index ${write - 1}, then move write forward.`)
    if (count > 1) {
      for (const digit of String(count)) {
        chars[write] = digit
        write += 1
        push('write_count', 10, `Write digit '${digit}' of the count ${count}.`,
          `The run is longer than one, so its count must be stored. Write digit '${digit}' of ${count} at index ${write - 1}.`)
      }
    } else {
      push('write_count', 9, `Run of length 1: no count is written.`,
        `The run has length 1, so the single character is enough. No count digits are written, and write stays where it is.`,
        { left: { label: 'Run length', value: count }, right: { label: 'One', value: 1 }, op: '=', verdict: 'Length one: skip the count.' })
    }
    ch = null
  }
  push('done', 11, `Done: compressed length ${write}.`,
    `The loop stops here because read has reached the end of the array at ${n}. Every run has been written, so the compressed length is ${write}.`)
  return { input, result: write, output: chars.slice(0, write), frames }
}

export const code = [
  'FUNCTION compress(chars)',
  '  write ← 0; read ← 0',
  '  WHILE read < length(chars)',
  '    ch ← chars[read]',
  '    count ← 0',
  '    WHILE read < length(chars) AND chars[read] = ch',
  '      read ← read + 1; count ← count + 1',
  '    chars[write] ← ch; write ← write + 1',
  '    IF count > 1 THEN',
  '      FOR EACH digit d IN str(count): chars[write] ← d; write ← write + 1',
  '  RETURN write',
]

export const python = `def compress(chars):
    write = 0
    read = 0
    n = len(chars)
    while read < n:
        ch = chars[read]
        count = 0
        while read < n and chars[read] == ch:
            read += 1
            count += 1
        chars[write] = ch
        write += 1
        if count > 1:
            for d in str(count):
                chars[write] = d
                write += 1
    return write`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11, 9: 13, 10: 14, 11: 17 }
