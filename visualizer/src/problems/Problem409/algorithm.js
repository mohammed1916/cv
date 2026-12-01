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
    why: null,
    compare: null,
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, message: 'Start with an empty tally.',
    why: 'We count every letter, then add up pairs, and repeat for each letter until the tally is used up. The tally starts empty, so no letter has been seen yet.' })

  for (let index = 0; index < s.length; index++) {
    const char = s[index]
    tally.set(char, (tally.get(char) ?? 0) + 1)
    push({ phase: 'count', activeLine: 4, index, current: char, count: tally.get(char),
      message: `'${char}' seen again: count becomes ${tally.get(char)}.`,
      why: `Position ${index} holds '${char}', so its count goes up to ${tally.get(char)}. Only the total matters for the palindrome, not the order.` })
  }

  for (const [char, count] of tally) {
    const pairs = Math.floor(count / 2)
    length += 2 * pairs
    paired += 1
    push({ phase: 'pair', activeLine: 7, current: char, count, pairs,
      message: `'${char}' has ${count}: ${pairs} mirrored pair${pairs === 1 ? '' : 's'}, adding ${2 * pairs}.`,
      why: `'${char}' has ${count} copies. Each pair needs two copies, so it gives ${pairs} pair${pairs === 1 ? '' : 's'} and adds ${2 * pairs} characters.`,
      compare: { left: { label: 'Copies', value: count }, right: { label: 'Pair size', value: 2 }, op: count >= 2 ? '>=' : '<', verdict: count >= 2 ? 'At least two copies, so a pair forms.' : 'Only one copy, so no pair forms.' } })
    if (count % 2 === 1) {
      center = true
      push({ phase: 'odd', activeLine: 8, current: char, count, pairs,
        message: `'${char}' is odd, so one copy is left over for the centre.`,
        why: `${count} is odd, so one copy of '${char}' has no partner. That single copy may sit in the centre, and only one centre is ever used.`,
        compare: { left: { label: 'Count mod 2', value: count % 2 }, right: { label: 'Zero', value: 0 }, op: '!=', verdict: 'Odd, so a centre candidate exists.' } })
    }
  }

  if (center) {
    length += 1
    push({ phase: 'center', activeLine: 9, message: `At least one letter is odd, so the centre adds 1. Length ${length}.`,
      why: `At least one letter left an unpaired copy, so one of those copies can go in the middle. That adds 1, giving length ${length}.` })
  } else {
    push({ phase: 'center', activeLine: 9, message: 'Every count is even, so no centre is needed.',
      why: 'Every letter has an even count, so every copy has a partner and no middle character is needed. The length stays as the sum of pairs.' })
  }

  push({ phase: 'done', activeLine: 10, message: `Longest palindrome length: ${length}.`,
    why: `The loop stops here because every letter has been counted and paired. The pairs and at most one centre make the longest palindrome, length ${length}.` })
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
