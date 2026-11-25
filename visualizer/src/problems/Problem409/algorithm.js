// Tally the letters. Each letter with count c contributes 2 * floor(c / 2) mirrored characters.
// Any letter with an odd count leaves one unpaired character, and one of them can sit in the centre.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty tally and length 0.' },
  { id: 'count', label: 'Count letter', description: 'Add one to the tally of the current letter. Case matters: "a" and "A" are different letters.' },
  { id: 'pair', label: 'Add pairs', description: 'A letter with count c can supply floor(c / 2) mirrored pairs, which add 2 characters each.' },
  { id: 'odd', label: 'Leftover letter', description: 'An odd count leaves one unpaired copy, so a centre is available.' },
  { id: 'center', label: 'Centre', description: 'Add one centre character when any letter was odd. Only one centre is possible.' },
  { id: 'done', label: 'Complete', description: 'Return the total length.' },
]

// Official constraints (verified against the cached statement): 1 <= length <= 2000 and
// only English letters, both cases. The trace is capped for playback; the solver is not.
const VISUAL_LIMIT = 200

export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (!/^[A-Za-z]+$/.test(s)) throw new Error('Use only English letters, upper or lower case.')
  if (s.length > 2000) throw new Error('The problem allows at most 2000 characters.')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} characters for the playback.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const tally = new Map()
  let length = 0
  let center = false
  let paired = 0

  const push = fields => frames.push({
    tally: [...tally].map(([char, count]) => ({ char, count })),
    length,
    center,
    paired,
    current: null,
    index: -1,
    count: 0,
    pairs: 0,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: 'Start with an empty tally.' })

  for (let index = 0; index < s.length; index++) {
    const char = s[index]
    tally.set(char, (tally.get(char) ?? 0) + 1)
    push({ phase: 'count', activeLine: 4, index, current: char, count: tally.get(char),
      message: `'${char}' seen again: count becomes ${tally.get(char)}.` })
  }

  for (const [char, count] of tally) {
    const pairs = Math.floor(count / 2)
    length += 2 * pairs
    paired += 1
    push({ phase: 'pair', activeLine: 7, current: char, count, pairs,
      message: `'${char}' has ${count}: ${pairs} mirrored pair${pairs === 1 ? '' : 's'}, adding ${2 * pairs}.` })
    if (count % 2 === 1) {
      center = true
      push({ phase: 'odd', activeLine: 8, current: char, count, pairs,
        message: `'${char}' is odd, so one copy is left over for the centre.` })
    }
  }

  if (center) {
    length += 1
    push({ phase: 'center', activeLine: 9, message: `At least one letter is odd, so the centre adds 1. Length ${length}.` })
  } else {
    push({ phase: 'center', activeLine: 9, message: 'Every count is even, so no centre is needed.' })
  }

  push({ phase: 'done', activeLine: 10, message: `Longest palindrome length: ${length}.` })
  return { input: s, result: length, frames }
}

export const code = [
  'FUNCTION longestPalindrome(s)',
  '  counts ← empty frequency map',
  '  FOR EACH c IN s',
  '    counts[c] ← counts[c] + 1',
  '  length ← 0, center ← false',
  '  FOR EACH count IN counts',
  '    length ← length + 2 × floor(count / 2)',
  '    IF count is odd THEN center ← true',
  '  IF center THEN length ← length + 1',
  '  RETURN length',
]

export const python = `def longest_palindrome(s):
    counts = {}
    for c in s:
        counts[c] = counts.get(c, 0) + 1
    length = 0
    center = False
    for count in counts.values():
        length += 2 * (count // 2)
        if count % 2 == 1:
            center = True
    if center:
        length += 1
    return length`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 11, 10: 13 }
