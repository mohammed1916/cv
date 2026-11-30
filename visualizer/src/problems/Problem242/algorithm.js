// Count letters in s up, count letters in t down. The strings are anagrams when no count goes negative
// and the lengths match.

export const phases = [
  { id: 'check_len', label: 'Compare lengths', description: 'Anagrams must have the same number of characters. Different lengths settle the answer at once.' },
  { id: 'init', label: 'Empty count map', description: 'Start with an empty map from each letter to its net count.' },
  { id: 'incr', label: 'Count s', description: 'Add one to the count of the current letter of s.' },
  { id: 'decr', label: 'Count t', description: 'Subtract one from the count of the current letter of t.' },
  { id: 'mismatch', label: 'Negative count', description: 'The count went below zero, so t uses this letter more often than s, and the answer is false.' },
  { id: 'done', label: 'Complete', description: 'Return the result: true when every count is zero or positive, false otherwise.' },
]

// Input shape: {"s": "...", "t": "..."}. Official constraints: 1 <= length <= 5 * 10^4, lowercase English letters.
// The empty-string preset is kept as a boundary case outside the official minimum. Visual limit: 16 letters each.
export const VISUAL_MAX_LENGTH = 16

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"s": "anagram", "t": "nagaram"}.')
  const { s, t } = input
  if (typeof s !== 'string' || typeof t !== 'string') throw new Error('s and t must be strings.')
  if (!/^[a-z]*$/.test(s) || !/^[a-z]*$/.test(t)) throw new Error('s and t must use lowercase English letters only.')
  if (s.length > VISUAL_MAX_LENGTH || t.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: s and t can have at most ${VISUAL_MAX_LENGTH} letters each.`)
  return { s, t }
}

export function buildTrace({ s, t }) {
  const frames = []
  const count = {}
  const snap = (phase, activeLine, message, fields = {}) => frames.push({
    phase, activeLine, message, s, t, count: { ...count }, idx: -1, which: null, letter: null, result: null, ...fields,
  })

  if (s.length !== t.length) {
    const lengthCompare = { left: { label: 'len(s)', value: s.length }, right: { label: 'len(t)', value: t.length }, op: '≠', verdict: 'Different, so the answer is false.' }
    snap('check_len', 2, `len(s)=${s.length}, len(t)=${t.length}. Different lengths, so return false.`, {
      result: false,
      why: `Anagrams use each letter the same number of times, so the lengths must match. Here len(s)=${s.length} and len(t)=${t.length}, so no rearrangement can work.`,
      compare: lengthCompare,
    })
    snap('done', 2, 'Lengths differ. Return false.', {
      result: false,
      why: 'The function stops here because the lengths differ. Counting the letters is not needed.',
      compare: null,
    })
    return { input: { s, t }, result: false, frames }
  }
  snap('check_len', 2, `len(s)=len(t)=${s.length}. Continue to count letters.`, {
    why: `Lengths match at ${s.length}, so the letters could still be the same. Counting is needed.`,
    compare: { left: { label: 'len(s)', value: s.length }, right: { label: 'len(t)', value: t.length }, op: '=', verdict: 'Equal, so keep checking the letters.' },
  })
  snap('init', 3, 'Start with an empty count map.', {
    why: 'Counts start empty. A letter not yet in the map counts as zero.',
    compare: null,
  })

  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    count[c] = (count[c] ?? 0) + 1
    snap('incr', 4, `s[${i}]='${c}': count['${c}'] becomes ${count[c]}.`, {
      idx: i, which: 's', letter: c,
      why: `Each letter of s adds one. '${c}' at index ${i} moves its count from ${count[c] - 1} to ${count[c]}.`,
      compare: null,
    })
  }

  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    count[c] = (count[c] ?? 0) - 1
    if (count[c] < 0) {
      snap('mismatch', 7, `t[${i}]='${c}': count['${c}'] becomes ${count[c]}, which is below 0. Return false.`, {
        idx: i, which: 't', letter: c, result: false,
        why: `The loop stops here because count['${c}'] went below zero: t has more '${c}' than s, so no rearrangement can match.`,
        compare: { left: { label: `count['${c}']`, value: count[c] }, right: { label: 'Zero', value: 0 }, op: '<', verdict: 'Negative, so the strings are not anagrams.' },
      })
      snap('done', 7, 'Return false.', {
        idx: i, which: 't', letter: c, result: false,
        why: 'The function returns false now. The loop stops early, so the rest of t is not read.',
        compare: null,
      })
      return { input: { s, t }, result: false, frames }
    }
    snap('decr', 6, `t[${i}]='${c}': count['${c}'] becomes ${count[c]}.`, {
      idx: i, which: 't', letter: c,
      why: `Each letter of t takes one away. '${c}' at index ${i} moves its count to ${count[c]}, which is still zero or more.`,
      compare: { left: { label: `count['${c}']`, value: count[c] }, right: { label: 'Zero', value: 0 }, op: '>=', verdict: 'Not negative, so keep going.' },
    })
  }

  snap('done', 8, 'Every count is zero, so s and t are anagrams. Return true.', {
    result: true,
    why: 'The loop stops here because every letter of t has been matched. Every count is zero, so s and t are anagrams.',
    compare: null,
  })
  return { input: { s, t }, result: true, frames }
}

export const code = [
  'FUNCTION isAnagram(s, t)',
  '  IF length(s) ≠ length(t) THEN RETURN false',
  '  count ← empty map',
  '  FOR EACH c IN s: count[c] ← count[c] + 1',
  '  FOR EACH c IN t',
  '    count[c] ← count[c] − 1',
  '    IF count[c] < 0 THEN RETURN false',
  '  RETURN true',
]

export const python = `def is_anagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            return False
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 9, 8: 11 }
