// Independently written teaching model. The sample inputs are invented for this visualization.
export const code = [
  'function removeOuterPairs(s):',
  '  depth = 0',
  '  kept = empty text',
  '  for ch in s:',
  '    if ch is "(":',
  '      if depth > 0: keep ch',
  '      depth = depth + 1',
  '    else:',
  '      depth = depth - 1',
  '      if new depth > 0: keep ch',
  '  return kept',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def remove_outermost(s):
    depth = 0
    kept = []
    for ch in s:
        if ch == "(":
            if depth > 0:
                kept.append(ch)
            depth += 1
        else:
            depth -= 1
            if depth:
                kept.append(ch)
    return "".join(kept)`

const PSEUDO = code.map(line => line.text)
const PY_LINES = python.split('\n')
function lineOf(lines, key) {
  const index = lines.findIndex(text => text.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, pseudoKey, pyKey, message, snapshot, why, compare = null) => ({
  phase,
  activeLine: lineOf(PSEUDO, pseudoKey),
  pythonLine: lineOf(PY_LINES, pyKey),
  message,
  snapshot,
  why,
  compare,
})
const depthCompare = (label, value, verdict) => ({
  left: { label, value },
  right: { label: 'Zero', value: 0 },
  op: '>',
  verdict,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Begin at depth zero with nothing kept.' },
  { id: 'inspect', label: 'Track depth', description: 'Read a bracket and update how deeply nested the scan is.' },
  { id: 'update', label: 'Keep or drop', description: 'Keep a bracket unless it is part of a primitive outer pair.' },
  { id: 'done', label: 'Result', description: 'Return the text with each outer pair removed.' },
]

export const inputLabel = 'JSON object with s, for example {"s":"(()())"}'
export const complexity = 'O(n) time and O(n) output. Depth is the only state tracked while scanning. The visualizer accepts up to 200 brackets.'
export const examples = [
  { label: 'Two primitives', input: '{"s":"(()())(())"}' },
  { label: 'Flat pairs', input: '{"s":"()()()()"}' },
  { label: 'Deep nesting', input: '{"s":"(((())))"}' },
  { label: 'Single pair', input: '{"s":"()"}' },
  { label: 'Equal sibling groups', input: '{"s":"()()()"}' },
  { label: 'Boundary: 100 pairs nested', input: '{"s":"(((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((())))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))"}' },
  { label: 'Long run: 100 pairs', input: '{"s":"(((()()(((())((((((((((())())))(((()())())(((((())(()(((()()(())))())()((((())()()((()(((())(())((()(()))())()())(())(())))()))))(((()))())))((())()((()())(())(()(()()))())())(()())))()())))))))))))))"}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || typeof input.s !== 'string') throw new Error('Use {"s": "..."} with parentheses.')
  if (input.s.length < 2 || input.s.length > 200) throw new Error('Use between 2 and 200 characters.')
  let depth = 0
  for (const ch of input.s) {
    if (ch !== '(' && ch !== ')') throw new Error('Only parentheses are allowed.')
    depth += ch === '(' ? 1 : -1
    if (depth < 0) throw new Error('A closing parenthesis has no opener.')
  }
  if (depth !== 0) throw new Error('Every opening parenthesis needs a closer.')
  return { s: input.s }
}

export function buildTrace({ s }) {
  const frames = []
  let depth = 0
  const kept = []
  frames.push(frame('start', 'depth = 0', 'depth = 0', 'Start at depth 0 with an empty result.', { s, depth, kept: '' },
    'Depth counts the open brackets not yet closed. Outside any pair it is 0, so the scan starts there.', null))
  for (let index = 0; index < s.length; index++) {
    const ch = s[index]
    frames.push(frame('inspect', 'for ch in s', 'for ch in s', `Read ${ch} at position ${index}.`, { s, index, ch, depth, kept: kept.join('') },
      `Bracket ${index + 1} of ${s.length} is next. Only the depth before it decides whether it is kept.`, null))
    if (ch === '(') {
      frames.push(frame('inspect', 'if ch is "("', 'if ch == "("', `An opener at depth ${depth}.`, { s, index, ch, depth, kept: kept.join('') },
        `This is an opener, and the depth before it is ${depth}. A depth above 0 means it sits inside an outer pair.`, null))
      if (depth > 0) {
        kept.push(ch)
        frames.push(frame('update', 'if depth > 0: keep', 'if depth > 0:', 'Depth is above zero, so this opener is inside an outer pair. Keep it.', { s, index, ch, depth, kept: kept.join('') },
          `Depth ${depth} is above 0, so this opener belongs to the inside of a primitive. It is kept.`, depthCompare('Depth before', depth, 'Above 0, so keep this opener.')))
      } else {
        frames.push(frame('update', 'if depth > 0: keep', 'if depth > 0:', 'Depth is zero, so this opener starts a primitive section. Drop it.', { s, index, ch, depth, kept: kept.join('') },
          `Depth ${depth} is not above 0, so this opener is the outer bracket of a primitive. It is dropped.`, depthCompare('Depth before', depth, 'Not above 0, so drop this opener.')))
      }
      depth += 1
      frames.push(frame('inspect', 'depth = depth + 1', 'depth += 1', `Depth becomes ${depth}.`, { s, index, ch, depth, kept: kept.join('') },
        `Opening a bracket adds one to the depth, so it becomes ${depth}.`, null))
    } else {
      depth -= 1
      frames.push(frame('inspect', 'depth = depth - 1', 'depth -= 1', `A closer lowers depth to ${depth}.`, { s, index, ch, depth, kept: kept.join('') },
        `Closing a bracket removes one from the depth, so it becomes ${depth}.`, null))
      if (depth > 0) {
        kept.push(ch)
        frames.push(frame('update', 'if new depth > 0', 'if depth:', 'Still inside an outer pair, so keep this closer.', { s, index, ch, depth, kept: kept.join('') },
          `The new depth ${depth} is above 0, so this closer still belongs inside a primitive. It is kept.`, depthCompare('New depth', depth, 'Above 0, so keep this closer.')))
      } else {
        frames.push(frame('update', 'if new depth > 0', 'if depth:', 'Depth returned to zero, so this closer ends the primitive. Drop it.', { s, index, ch, depth, kept: kept.join('') },
          `The new depth is 0, so this closer ends an outer pair. It is dropped.`, depthCompare('New depth', depth, 'Not above 0, so drop this closer.')))
      }
    }
  }
  frames.push(frame('done', 'for ch in s', 'for ch in s', `The loop stops here because all ${s.length} brackets have been read.`, { s, depth, kept: kept.join('') },
    'No bracket is left, and the depth is back to 0, so the scan ends.', null))
  const result = kept.join('')
  frames.push(frame('done', 'return kept', 'return "".join', `Result: ${result || 'empty text'}.`, { s, depth, kept: result, result },
    'The kept brackets are the insides of each primitive, in their original order.', null))
  return { input: { s }, result, frames }
}
