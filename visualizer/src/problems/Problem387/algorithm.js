// Two passes: count every letter, then return the first index whose letter has count 1.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty count table.' },
  { id: 'count', label: 'Count letters', description: 'Add one to the count of each letter in the string.' },
  { id: 'search', label: 'Scan in order', description: 'Check each index from the left; the letter at this index is repeated until its count says otherwise.' },
  { id: 'found', label: 'Unique letter', description: 'This letter has count 1, so its index is the first unique character.' },
  { id: 'complete', label: 'Complete', description: 'Return the index, or -1 when every letter repeats.' },
]

// Official constraints (verified against local reference): 1 <= length <= 10^5, lowercase letters only.
// Visual limit: the letter tiles are shown for at most 40 characters (labelled; the solver itself is not limited).
const VISUAL_LIMIT = 40

export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length === 0) throw new Error('Enter at least one letter.')
  if (!/^[a-z]+$/.test(s)) throw new Error('Use lowercase letters a to z only.')
  if (s.length > VISUAL_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_LIMIT} letters.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const counts = {}
  const push = fields => frames.push({ input: s, index: -1, letter: null, counts: { ...counts }, result: null, ...fields })

  push({ phase: 'init', activeLine: 2, why: 'We do this step and repeat it until we find a letter with count 1, or run out of letters. First we count every letter, then we scan from the left. The count table starts empty.', message: 'Empty count table.' })
  for (let index = 0; index < s.length; index++) {
    const letter = s[index]
    counts[letter] = (counts[letter] ?? 0) + 1
    push({ phase: 'count', activeLine: 3, index, letter, why: `Letter ${index} is '${letter}', so its count goes up to ${counts[letter]}. Counting first means every letter's total is known before the scan.`, message: `s[${index}] = '${letter}': count is ${counts[letter]}.` })
  }

  for (let index = 0; index < s.length; index++) {
    const letter = s[index]
    push({ phase: 'search', activeLine: 4, index, letter, why: `The scan checks index ${index}, letter '${letter}'. Its total count is ${counts[letter]}, so we test whether it is exactly 1.`, message: `Check index ${index}, letter '${letter}'.` })
    if (counts[letter] === 1) {
      push({ phase: 'found', activeLine: 5, index, letter, result: index, compare: { left: { label: `Count of '${letter}'`, value: counts[letter] }, right: { label: 'Unique needs', value: 1 }, op: '===', verdict: 'Equal, so this is the first unique letter.' }, why: `'${letter}' has count ${counts[letter]}, which equals 1. Nothing earlier was unique, so index ${index} is the answer and the loop stops here.`, message: `'${letter}' appears once, so return index ${index}.` })
      push({ phase: 'complete', activeLine: 5, index, letter, result: index, why: `The loop stops here at index ${index} because the first unique letter was found. Earlier letters were all checked and repeated.`, message: `Return ${index}.` })
      return { input: s, result: index, frames }
    }
    push({ phase: 'search', activeLine: 5, index, letter, compare: { left: { label: `Count of '${letter}'`, value: counts[letter] }, right: { label: 'Unique needs', value: 1 }, op: '!==', verdict: 'Not equal, so this letter repeats. Keep going.' }, why: `'${letter}' has count ${counts[letter]}, not 1, so index ${index} is not unique. The scan backtracks to the next index to the right.`, message: `'${letter}' has count ${counts[letter]}: not unique, keep going.` })
  }

  push({ phase: 'complete', activeLine: 6, result: -1, why: 'The scan reached the end without a count of 1. The loop stops here because every letter repeats, so the answer is -1.', message: 'Every letter repeats: return -1.' })
  return { input: s, result: -1, frames }
}

export const code = [
  'FUNCTION firstUniqChar(s)',
  '  counts ← empty map',
  '  FOR EACH ch IN s: counts[ch] ← counts[ch] + 1',
  '  FOR i FROM 0 TO length(s) − 1',
  '    IF counts[s[i]] = 1 THEN RETURN i',
  '  RETURN −1',
]

export const python = `def first_uniq_char(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 8 }
