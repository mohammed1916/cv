// Own character-by-character rewrite. The sample address is invented for this visualization.
const CODE_TEXT = `function defang(address) {
  const out = []
  for (const ch of address) {
    if (ch === '.') {
      out.push('[.]')
    } else {
      out.push(ch)
    }
  }
  return out.join('')
}`

export const python = `def defang(address):
    out = []
    for ch in address:
        if ch == ".":
            out.append("[.]")
        else:
            out.append(ch)
    return "".join(out)`

const PY = python.split('\n')
export const code = CODE_TEXT.split('\n').map((text, index) => ({ line: index + 1, text }))

const STEP = {
  start: ['const out = []', 'out = []'],
  read: ['for (const ch of address)', 'for ch in address'],
  dot: ["out.push('[.]')", 'out.append("[.]")'],
  keep: ['out.push(ch)', 'out.append(ch)'],
  done: ['return out.join', 'return "".join(out)'],
}
function lineOf(lines, key) {
  const index = lines.findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, step, message, snapshot, why, compare = null) => ({
  phase,
  activeLine: lineOf(CODE_TEXT.split('\n'), STEP[step][0]),
  pythonLine: lineOf(PY, STEP[step][1]),
  message,
  snapshot,
  why,
  compare,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty output.' },
  { id: 'read', label: 'Read', description: 'Look at the next character of the address.' },
  { id: 'dot', label: 'Dot', description: 'Write a dot as three characters, brackets included.' },
  { id: 'keep', label: 'Copy', description: 'Copy a digit to the output unchanged.' },
  { id: 'done', label: 'Result', description: 'Return the rewritten text.' },
]

export const inputLabel = 'Dotted IPv4 address text, e.g. "10.0.0.7"'
export const complexity = 'O(n) time and O(n) output space, where n is the address length. The visualizer accepts up to 15 characters.'
export const examples = [
  { label: 'Sample', input: '"10.0.0.7"' },
  { label: 'Zero octets', input: '"0.0.0.0"' },
  { label: 'Large octets', input: '"255.1.99.254"' },
  { label: 'Single digit octets', input: '"1.1.1.1"' },
  { label: 'Largest possible address', input: '"255.255.255.255"' },
  { label: 'Zero then one octet', input: '"0.0.0.1"' },
  { label: 'Long run: 15 characters', input: '"192.168.100.250"' },
]

export function parseInput(text) {
  const value = JSON.parse(text)
  if (typeof value !== 'string') throw new Error('Use a JSON string such as "10.0.0.7".')
  if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(value)) throw new Error('Use four dot-separated groups of digits.')
  if (value.length > 15) throw new Error('Use at most 15 characters.')
  return value
}

export function buildTrace(address) {
  const out = []
  let rendered = ''
  const snap = extra => ({ address, out: [...out], rendered, ...extra })
  const frames = [frame('start', 'start', 'The output starts empty.', snap({ index: -1 }),
    `We start with an empty output and then repeat one step for each character. The address has ${address.length} characters, so the loop will run ${address.length} times.`)]
  for (let index = 0; index < address.length; index++) {
    const ch = address[index]
    frames.push(frame('read', 'read', `Read "${ch}" at position ${index}.`, snap({ index }),
      `The loop is at position ${index} of ${address.length - 1}. The character here is "${ch}", and the next check decides what goes to the output.`))
    if (ch === '.') {
      out.push('[.]')
      rendered = out.join('')
      frames.push(frame('dot', 'dot', 'A separator becomes [.] in the output.', snap({ index }),
        `The check asks whether "${ch}" equals the dot, and it does, so the three characters [.] are written instead of the dot.`,
        { left: { label: 'character', value: ch }, right: { label: 'dot', value: '.' }, op: '=', verdict: 'It matches, so the dot is replaced.' }))
    } else {
      out.push(ch)
      rendered = out.join('')
      frames.push(frame('keep', 'keep', `Digit "${ch}" is copied unchanged.`, snap({ index }),
        `The check asks whether "${ch}" equals the dot, and it does not, so the character is copied as it is.`,
        { left: { label: 'character', value: ch }, right: { label: 'dot', value: '.' }, op: '≠', verdict: 'It differs, so the character is copied unchanged.' }))
    }
  }
  const result = out.join('')
  frames.push(frame('done', 'done', 'Return the rewritten address.', snap({ index: address.length, rendered: result }),
    `The loop stops here because position ${address.length} is past the last character, so every character has been read. The output holds ${out.length} pieces and is returned.`))
  return { input: address, result, frames }
}
