export const code = `function shortestWayToFormString(source, target) {
  let pieces = 0
  let next = 0
  while (next < target.length) {
    pieces++
    const before = next
    for (const letter of source) {
      if (next < target.length && letter === target[next]) next++
    }
    if (next === before) return -1
  }
  return pieces
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def shortest_way(source, target):
    pieces = 0
    next_index = 0
    while next_index < len(target):
        pieces += 1
        before = next_index
        for letter in source:
            if next_index < len(target) and letter == target[next_index]:
                next_index += 1
        if next_index == before:
            return -1
    return pieces


if __name__ == "__main__":
    print(shortest_way("abc", "abcbc"))
`

const PY_LINES = python.split('\n')
const L = text => {
  const index = code.findIndex(item => item.text.includes(text))
  if (index < 0) throw new Error(`Missing code line: ${text}`)
  return index + 1
}
const P = text => {
  const index = PY_LINES.findIndex(item => item.includes(text))
  if (index < 0) throw new Error(`Missing python line: ${text}`)
  return index + 1
}

const MAX_LENGTH = 12

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object with source and target strings.')
  const { source, target } = input
  if (typeof source !== 'string' || source.length > MAX_LENGTH) throw new Error(`source is a string of at most ${MAX_LENGTH} characters.`)
  if (typeof target !== 'string' || target.length > MAX_LENGTH) throw new Error(`target is a string of at most ${MAX_LENGTH} characters.`)
  return { source, target }
}

export function buildTrace({ source, target }) {
  const frames = []
  const assign = new Array(target.length).fill(0)
  let pieces = 0
  let next = 0
  const state = (extra = {}) => ({ source, target, assign: assign.slice(), next, pieces, scan: -1, ...extra })
  const add = (phase, line, py, message, extra) => frames.push({ phase, activeLine: L(line), pythonLine: P(py), message, ...state(extra) })
  add('start', 'let pieces = 0', 'pieces = 0', 'Nothing is formed yet. Target position 0 is the next letter needed.', { why: 'We need the first target letter, so next is 0 and no piece has been counted yet. Each piece will be one left-to-right pass over source.' })
  let result = null
  while (next < target.length) {
    pieces += 1
    const before = next
    add('piece', 'pieces++', 'pieces += 1', `Piece ${pieces} starts at target position ${next} (needs "${target[next]}").`, { why: `Target position ${next} is still unmatched, so piece ${pieces} starts a fresh pass over source from its first letter.` })
    for (let j = 0; j < source.length; j++) {
      if (next < target.length && source[j] === target[next]) {
        assign[next] = pieces
        add('take', 'next++', 'next_index += 1', `source[${j}] = "${source[j]}" matches target[${next}]; piece ${pieces} takes it.`, { scan: j, why: `The letter "${source[j]}" equals target[${next}], the next letter still needed, so piece ${pieces} takes it and the needed position moves forward.`, compare: { left: { label: 'Source letter', value: source[j] }, right: { label: 'Needed letter', value: target[next] }, op: '=', verdict: 'Match, so the piece advances.' } })
        next += 1
      } else {
        add('scan', 'if (next < target.length', 'if next_index < len(target) and letter', `source[${j}] = "${source[j]}" does not help piece ${pieces}.`, { scan: j, why: next < target.length ? `Piece ${pieces} is looking for target position ${next}, and "${source[j]}" is not that letter, so the piece skips it and moves on.` : 'Every target letter is already placed, so this source letter changes nothing.', compare: next < target.length ? { left: { label: 'Source letter', value: source[j] }, right: { label: 'Needed letter', value: target[next] }, op: '≠', verdict: 'No match, so the piece skips this letter.' } : null })
      }
    }
    if (next === before) {
      add('stuck', 'return -1', 'return -1', `No letter matched in piece ${pieces}; target "${target[next]}" at position ${next} cannot be formed.`, { why: `A full pass over source matched nothing for piece ${pieces}, so target position ${next} can never be reached. The loop breaks here and returns -1.` })
      result = -1
      break
    }
  }
  if (result === null) result = pieces
  add('done', 'return pieces', 'return pieces', result === -1 ? 'The target cannot be formed.' : `${result} piece${result === 1 ? '' : 's'} form the target.`, { pieces: result === -1 ? pieces : result, next, why: result === -1 ? 'The loop stopped early with -1 because a full pass made no progress.' : `The loop stops because next (${next}) reached the target length ${target.length}, so ${pieces} piece${pieces === 1 ? '' : 's'} cover the whole target.` })
  return { input: { source, target }, result, frames }
}
