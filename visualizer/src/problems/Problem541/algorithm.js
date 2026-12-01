// Reverse the first k characters of every block of 2k characters.
// Each block start i reverses the segment [i, min(i + k, n)); the rest of the block stays as it is.

export const phases = [
  { id: 'init', label: 'Start', description: 'Split the string into a mutable list of characters.' },
  { id: 'process', label: 'Pick block', description: 'Take the next block start i and the segment [i, end) inside its first k characters.' },
  { id: 'reverse', label: 'Reverse segment', description: 'Reverse that segment in place. Characters after it in the same block stay unchanged.' },
  { id: 'done', label: 'Complete', description: 'Join the list back into one string.' },
]

// Visual limit: the scene draws one tile per character, so the view accepts up to 60 characters.
// The official range is larger (verified: 1 <= s.length <= 10^4 and 1 <= k <= 10^4).
export const VISUAL_LIMIT = 60

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON such as {"s": "abcdefg", "k": 2}.')
  }
  if (!value || typeof value.s !== 'string') throw new Error('Field "s" must be a string.')
  if (!Number.isInteger(value.k)) throw new Error('Field "k" must be an integer.')
  if (value.s.length < 1 || value.s.length > 10000) throw new Error('The official length is 1 to 10^4 characters.')
  if (value.k < 1 || value.k > 10000) throw new Error('The official range for k is 1 to 10^4.')
  if (value.s.length > VISUAL_LIMIT) throw new Error(`Visual limit: this view shows up to ${VISUAL_LIMIT} characters.`)
  return { s: value.s, k: value.k }
}

export function buildTrace({ s, k }) {
  const frames = []
  const chars = s.split('')
  const n = chars.length
  const push = fields => frames.push({ k, arr: [...chars], ...fields })

  push({
    phase: 'init', activeLine: 2, blockStart: null, segStart: null, segEnd: null, finishedUpTo: 0,
    why: `We do this step and repeat it until the block start passes the end of the string. There are ${n} characters, and k = ${k}, so each block is ${2 * k} characters long and only its first ${k} are reversed.`,
    message: `Start with ${n} characters and k = ${k}.`,
  })

  for (let i = 0; i < n; i += 2 * k) {
    const end = Math.min(i + k, n)
    const blockEnd = Math.min(i + 2 * k, n)
    const fullSegment = i + k <= n
    push({
      phase: 'process', activeLine: 4, blockStart: i, segStart: i, segEnd: end, finishedUpTo: i,
      why: `The block starts at ${i}. ${fullSegment
        ? `Since ${i + k} is at most ${n}, the full ${k} characters are reversed: [${i}, ${end}).`
        : `Only ${n - i} characters remain, fewer than k = ${k}, so all of them are reversed: [${i}, ${end}).`}`,
      compare: { left: { label: 'i + k', value: i + k }, right: { label: 'Length', value: n }, op: fullSegment ? '<=' : '>', verdict: fullSegment ? 'Within the string, so the segment has k characters.' : 'Past the end, so the segment stops at the last character.' },
      message: `Block starts at ${i}. The segment to reverse is [${i}, ${end}).`,
    })
    const segment = chars.slice(i, end).reverse()
    for (let j = 0; j < segment.length; j++) chars[i + j] = segment[j]
    const tail = blockEnd - end
    push({
      phase: 'reverse', activeLine: 5, blockStart: i, segStart: i, segEnd: end, finishedUpTo: blockEnd,
      why: tail > 0
        ? `After reversing [${i}, ${end}) to "${segment.join('')}", the next ${tail} characters of this block (positions ${end} to ${blockEnd - 1}) stay as they were, because only the first k are reversed.`
        : `Reversing [${i}, ${end}) to "${segment.join('')}" finishes this block, because the block has no characters after position ${end}.`,
      message: tail > 0
        ? `Reversed to "${segment.join('')}". Positions ${end} to ${blockEnd - 1} are not reversed in this block.`
        : `Reversed to "${segment.join('')}". The block ends here, so nothing else changes.`,
    })
  }

  push({
    phase: 'done', activeLine: 3, blockStart: null, segStart: null, segEnd: null, finishedUpTo: n,
    why: `The loop stops here because the next block start is at or past the end of the ${n} characters. Every block has been handled.`,
    message: `Loop stops after the last block.`,
  })

  const result = chars.join('')
  push({
    phase: 'done', activeLine: 6, blockStart: null, segStart: null, segEnd: null, finishedUpTo: n,
    why: `Join the list back into one string: "${result}". This is the answer, with each reversed head in its place.`,
    message: `Done. Result "${result}".`,
  })
  return { input: { s, k }, result, frames }
}

export const code = [
  'FUNCTION reverseStr(s, k)',
  '  chars ← list of characters of s',
  '  FOR i FROM 0 TO len(s) − 1 STEP 2k',
  '    end ← min(i + k, len(s))',
  '    REVERSE chars[i .. end − 1] IN PLACE',
  '  RETURN join(chars)',
]

export const python = `def reverse_str(s, k):
    chars = list(s)
    for i in range(0, len(s), 2 * k):
        chars[i:i + k] = chars[i:i + k][::-1]
    return ''.join(chars)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 3, 5: 4, 6: 5 }
