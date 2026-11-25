// Count each character, order the characters by count, then emit each block of repeats.
export const phases = [
  { id: 'start', label: 'Start', description: 'Read the string with an empty frequency tally.' },
  { id: 'counting', label: 'Count', description: 'Add one to the tally for the character just read.' },
  { id: 'counted', label: 'Tally complete', description: 'Every character has been counted; the tally holds each distinct character once.' },
  { id: 'sorted', label: 'Order by count', description: 'Put the distinct characters in descending order of their counts.' },
  { id: 'building', label: 'Emit block', description: 'Append one character repeated by its full count to the result.' },
  { id: 'done', label: 'Complete', description: 'Return the concatenated blocks.' },
]

// Visual limit, not an official constraint: short strings keep every snapshot readable.
export const VISUAL_MAX_LENGTH = 60

// Official constraint (checked against local reference): 1 <= s.length <= 5 * 10^5.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length === 0) throw new Error('Enter at least one character.')
  if (s.length > VISUAL_MAX_LENGTH) throw new Error(`The visual accepts at most ${VISUAL_MAX_LENGTH} characters.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const tally = new Map()
  let order = null
  let result = ''
  let emitted = 0
  let read = 0

  // Each frame is a full snapshot: copies of the tally, order and result at that moment.
  const push = fields => frames.push({
    index: read,
    currentChar: null,
    tally: [...tally],
    order: order ? order.map(([ch, n]) => [ch, n]) : null,
    result,
    emitted,
    ...fields,
  })

  push({ phase: 'start', activeLine: 2, message: `Start with an empty tally for "${s}".` })

  for (const ch of s) {
    tally.set(ch, (tally.get(ch) ?? 0) + 1)
    read++
    push({ phase: 'counting', activeLine: 4, currentChar: ch, message: `Read '${ch}': count ${tally.get(ch)}.` })
  }

  push({ phase: 'counted', activeLine: 5, message: `All ${read} characters counted; ${tally.size} distinct.` })

  order = [...tally].sort((a, b) => b[1] - a[1])
  push({ phase: 'sorted', activeLine: 5, message: `Order by count: ${order.map(([ch, n]) => `'${ch}'×${n}`).join(', ')}.` })

  for (const [ch, count] of order) {
    result += ch.repeat(count)
    emitted++
    push({ phase: 'building', activeLine: 8, currentChar: ch, message: `Emit '${ch}' × ${count}. Result "${result}".` })
  }

  push({ phase: 'done', activeLine: 9, message: `Done: "${result}".` })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION frequencySort(s)',
  '  tally ← empty map from character to count',
  '  FOR EACH ch IN s',
  '    tally[ch] ← tally[ch] + 1, treating a missing count as 0',
  '  order ← tally entries sorted by count, descending',
  '  result ← empty string',
  '  FOR EACH (ch, count) IN order',
  '    result ← result + ch repeated count times',
  '  RETURN result',
]

export const python = `def frequency_sort(s: str) -> str:
    tally = {}
    for ch in s:
        tally[ch] = tally.get(ch, 0) + 1
    order = sorted(tally.items(), key=lambda item: item[1], reverse=True)
    result = ''
    for ch, count in order:
        result += ch * count
    return result`

// Pseudocode line -> Python line. The two listings have the same nine steps.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9 }
