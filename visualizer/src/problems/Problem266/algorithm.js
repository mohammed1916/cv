// Palindrome Permutation: a multiset of letters can be arranged as a palindrome exactly when
// at most one letter has an odd count. A set of "currently odd" letters tracks this in one pass.
export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with no letters in the odd set.' },
  { id: 'add', label: 'Add to odd set', description: 'This letter has an odd count so far, so it joins the odd set.' },
  { id: 'remove', label: 'Remove from odd set', description: 'This letter now has an even count, so it leaves the odd set.' },
  { id: 'done', label: 'Verdict', description: 'At most one odd letter means a palindrome arrangement exists.' },
]

// Input is the text itself (optionally wrapped in double quotes).
// Visual limit: strings longer than 60 characters are rejected so the tile row stays legible.
// The solver itself has no such limit.
export function parseInput(text) {
  const s = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (s.length > 60) throw new Error('Visual limit: enter at most 60 characters.')
  return s
}

export function buildTrace(s) {
  const frames = []
  const odd = new Set()
  const counts = {}
  const snap = fields => ({
    index: -1, char: null, toggledOn: null, result: null,
    ...fields,
    odd: [...odd],
    counts: { ...counts },
  })

  frames.push(snap({ phase: 'init', activeLine: 2, message: 'Start with an empty odd set.',
    why: 'We toggle each letter in and out of a set, and we repeat this until every letter has been read. At the end, at most one letter may be left in the set. The set starts empty, so no letter has an odd count yet.' }))
  for (let index = 0; index < s.length; index += 1) {
    const char = s[index]
    counts[char] = (counts[char] || 0) + 1
    if (odd.has(char)) {
      odd.delete(char)
      frames.push(snap({ phase: 'remove', activeLine: 4, index, char, toggledOn: false,
        why: `'${char}' has now been read ${counts[char]} time(s), an even number, so it leaves the set. The set now holds ${odd.size} letter(s).`,
        message: `'${char}' has an even count now (${counts[char]}), so it leaves the odd set.` }))
    } else {
      odd.add(char)
      frames.push(snap({ phase: 'add', activeLine: 5, index, char, toggledOn: true,
        why: `'${char}' has been read ${counts[char]} time(s), an odd number, so it joins the set. The set now holds ${odd.size} letter(s).`,
        message: `'${char}' has an odd count now (${counts[char]}), so it joins the odd set.` }))
    }
  }

  const result = odd.size <= 1
  frames.push(snap({ phase: 'done', activeLine: 6, index: s.length - 1, result,
    why: s.length === 0
      ? `The loop stops here because the string is empty, so there are no letters to read. The set holds ${odd.size} letter(s), and the check is ${odd.size} <= 1.`
      : `The loop stops here because all ${s.length} letter(s) have been read. The set holds ${odd.size} letter(s), and the check is ${odd.size} <= 1.`,
    compare: { left: { label: 'Odd letters left', value: odd.size }, right: { label: 'Allowed', value: 1 }, op: result ? '<=' : '>',
      verdict: result ? 'At most one, so a palindrome arrangement exists.' : 'More than one, so no palindrome arrangement exists.' },
    message: result ? `${odd.size} odd letter(s): a palindrome arrangement exists.` : `${odd.size} odd letters: no palindrome arrangement exists.` }))
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION canPermutePalindrome(s)',
  '  odd ← empty set',
  '  FOR EACH char IN s',
  '    IF char IS IN odd THEN REMOVE char FROM odd',
  '    ELSE ADD char TO odd',
  '  RETURN size(odd) ≤ 1',
]

export const python = `def can_permute_palindrome(s):
    odd = set()
    for char in s:
        if char in odd:
            odd.remove(char)
        else:
            odd.add(char)
    return len(odd) <= 1`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 7, 6: 8 }
