// Palindrome Permutation II: a palindrome is its left half, an optional middle letter, and the
// reversed left half. Build each distinct left half by backtracking over the letters that remain.
export const phases = [
  { id: 'init', label: 'Count', description: 'Count how many times each letter appears.' },
  { id: 'check', label: 'Check odd counts', description: 'More than one odd count means no palindrome exists.' },
  { id: 'prepare', label: 'Prepare halves', description: 'Keep one middle letter if needed, and half of each letter count for the left side.' },
  { id: 'choose', label: 'Choose a letter', description: 'Place a letter that still has half-count left at the end of the left half.' },
  { id: 'undo', label: 'Undo choice', description: 'Return the letter to the pool so another choice can be tried.' },
  { id: 'found', label: 'Mirror and record', description: 'The left half is complete: mirror it around the middle and record the palindrome.' },
  { id: 'done', label: 'Complete', description: 'Return every distinct palindrome found.' },
]

// Input is the text itself (optionally wrapped in double quotes).
// Visual limit: at most 9 characters, so the backtracking tree stays small enough to step through.
// The solver itself has no such limit.
export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (s.length > 9) throw new Error('Visual limit: enter at most 9 characters.')
  return s
}

export function buildTrace(s) {
  const frames = []
  const counts = {}
  for (const char of s) counts[char] = (counts[char] || 0) + 1
  const letters = Object.keys(counts).sort()
  const odd = letters.filter(char => counts[char] % 2 === 1)
  const half = Object.fromEntries(letters.map(char => [char, Math.floor(counts[char] / 2)]))
  const total = letters.reduce((sum, char) => sum + half[char], 0)
  const middle = odd[0] ?? ''
  const path = []
  const result = []

  const snap = fields => ({
    activeLine: 2, current: null, message: '',
    ...fields,
    counts: { ...counts },
    odd: [...odd],
    half: { ...half },
    middle,
    path: path.join(''),
    result: [...result],
  })

  frames.push(snap({ phase: 'init', activeLine: 2, message: `Count letters in "${s}".`,
    why: `We build palindromes one left half at a time and repeat that until every half is placed. First we count the letters of "${s}" to know what is available.` }))
  frames.push(snap({ phase: 'check', activeLine: 3, message: `${odd.length} letter${odd.length === 1 ? '' : 's'} have an odd count.`,
    why: `A palindrome mirrors its left half, so at most one letter can be left over for the middle. Here ${odd.length} letter${odd.length === 1 ? ' has' : 's have'} an odd count.`,
    compare: { left: { label: 'Odd-count letters', value: odd.length }, right: { label: 'Allowed', value: 1 }, op: odd.length > 1 ? '>' : '<=', verdict: odd.length > 1 ? 'Too many, so no palindrome exists.' : 'Within the limit, so a palindrome is possible.' } }))

  if (odd.length > 1) {
    frames.push(snap({ phase: 'done', activeLine: 4, message: 'More than one odd count: no palindrome can be formed. Return an empty list.',
      why: 'The loop stops here before any building starts, because two or more letters cannot be mirrored into a palindrome. The answer is an empty list.' }))
    return { input: s, result: [], frames }
  }

  frames.push(snap({ phase: 'prepare', activeLine: 6,
    message: `Middle is ${middle ? `'${middle}'` : 'empty'}; the left half needs ${total} letter${total === 1 ? '' : 's'}.`,
    why: `${middle ? `'${middle}' is the only odd letter, so it sits alone in the middle.` : 'Every count is even, so the middle is empty.'} Each other letter contributes half its count to the left side, which needs ${total} letter${total === 1 ? '' : 's'} in total.` }))

  function backtrack() {
    if (path.length === total) {
      const left = path.join('')
      const palindrome = left + middle + [...left].reverse().join('')
      result.push(palindrome)
      frames.push(snap({ phase: 'found', activeLine: 9, current: palindrome, message: `Mirror "${left}" to get ${palindrome}.`,
        why: `The left half "${left}" is complete, so the mirror image completes the palindrome. This branch ends here and returns.`,
        compare: { left: { label: 'Letters placed', value: path.length }, right: { label: 'Letters needed', value: total }, op: '=', verdict: 'Complete, so record it and stop this branch.' } }))
      return
    }
    for (const char of letters) {
      if (half[char] === 0) continue
      half[char] -= 1
      path.push(char)
      frames.push(snap({ phase: 'choose', activeLine: 11, current: char, message: `Place '${char}' in the left half: "${path.join('')}".`,
        why: `We try '${char}' at position ${path.length} of the left half, which still has room for ${total - path.length} more letter${total - path.length === 1 ? '' : 's'}.`,
        compare: { left: { label: 'Letters placed', value: path.length }, right: { label: 'Letters needed', value: total }, op: path.length < total ? '<' : '=', verdict: path.length < total ? 'Not full yet, so keep choosing from the remaining half-counts.' : 'Full, so the left half is ready to mirror.' } }))
      backtrack()
      path.pop()
      half[char] += 1
      frames.push(snap({ phase: 'undo', activeLine: 11, current: char, message: `Backtrack: take '${char}' back out of the left half.`,
        why: `Every palindrome starting with this choice has been listed, so we backtrack: '${char}' goes back in the pool and the next letter is tried.` }))
    }
  }

  backtrack()
  frames.push(snap({ phase: 'done', activeLine: 13, message: `Finished with ${result.length} distinct palindrome${result.length === 1 ? '' : 's'}.`,
    why: `The loop stops here because every letter has been tried at every position. The search found ${result.length} distinct palindrome${result.length === 1 ? '' : 's'}.` }))
  return { input: s, result: [...result], frames }
}

export const code = [
  'FUNCTION generatePalindromes(s)',
  '  counts ← frequency of each character in s',
  '  odd ← characters whose count is odd',
  '  IF size(odd) > 1 THEN RETURN empty list',
  '  middle ← odd[0] if any, else empty',
  '  half[c] ← counts[c] DIV 2; total ← sum of half',
  '  result ← empty list; path ← empty list',
  '  FUNCTION backtrack()',
  '    IF length(path) = total THEN ADD path + middle + reverse(path) TO result; RETURN',
  '    FOR EACH character c WITH half[c] > 0 (sorted)',
  '      half[c] ← half[c] - 1; APPEND c TO path; backtrack(); POP path; half[c] ← half[c] + 1',
  '  backtrack()',
  '  RETURN result',
]

export const python = `from collections import Counter
def generate_palindromes(s):
    counts = Counter(s)
    odd = [ch for ch, n in counts.items() if n % 2]
    if len(odd) > 1:
        return []
    middle = odd[0] if odd else ''
    half_counts = {ch: n // 2 for ch, n in counts.items()}
    half_len = sum(half_counts.values())
    result = []
    path = []
    def backtrack():
        if len(path) == half_len:
            left = ''.join(path)
            result.append(left + middle + left[::-1])
            return
        for ch in sorted(half_counts):
            if half_counts[ch] > 0:
                half_counts[ch] -= 1
                path.append(ch)
                backtrack()
                path.pop()
                half_counts[ch] += 1
    backtrack()
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 4, 4: 5, 5: 7, 6: 8, 7: 10, 8: 12, 9: 13, 10: 17, 11: 19, 12: 24, 13: 25 }
