// Expand around every centre: an odd centre is one character, an even centre sits
// between two characters. Each successful expansion is one palindromic substring.

// Visual limit (not a solver limit): the workspace traces at most this many characters.
export const VISUAL_CHAR_LIMIT = 40
const RECENT = 8

export const phases = [
  { id: 'init', label: 'Start', description: 'Start the count at zero.' },
  { id: 'center-odd', label: 'Odd centre', description: 'Start with L = R = centre. The palindrome has odd length.' },
  { id: 'expand-odd', label: 'Expand odd', description: 'The characters at L and R match, so this odd palindrome counts. Move both pointers outward.' },
  { id: 'center-even', label: 'Even centre', description: 'Start with L = centre and R = centre + 1. The palindrome has even length.' },
  { id: 'expand-even', label: 'Expand even', description: 'The characters at L and R match, so this even palindrome counts. Move both pointers outward.' },
  { id: 'done', label: 'Complete', description: 'Every centre has been expanded; return the count.' },
]

// Input: a lowercase string. Official constraints were not verified against a local statement copy (unverified).
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s.length < 1) throw new Error('Enter at least one lowercase letter.')
  if (!/^[a-z]+$/.test(s)) throw new Error('Use lowercase English letters only.')
  if (s.length > VISUAL_CHAR_LIMIT) throw new Error(`Visual limit: this workspace traces at most ${VISUAL_CHAR_LIMIT} characters.`)
  return s
}

export function buildTrace(s) {
  const n = s.length
  const frames = []
  const found = []
  let count = 0
  const push = fields => frames.push({
    center: -1,
    l: -1,
    r: -1,
    isEven: false,
    count,
    foundCount: found.length,
    recent: found.slice(-RECENT).map(([l, r]) => ({ l, r, text: s.slice(l, r + 1) })),
    why: null,
    compare: null,
    ...fields,
  })
  // A stop frame marks the moment an expansion loop exits: a mismatch, or one pointer past the string edge.
  const stop = (phase, activeLine, center, l, r, isEven) => {
    const inside = l >= 0 && r < n
    const why = inside
      ? `The loop stops here because s[${l}] = '${s[l]}' and s[${r}] = '${s[r]}' differ, so no longer palindrome grows from this centre.`
      : `The loop stops here because ${l < 0 ? 'L' : 'R'} has run past the ${l < 0 ? 'start' : 'end'} of the string, so no longer palindrome grows from this centre.`
    push({ phase, activeLine, center, l, r, isEven, why, message: inside ? `Mismatch at L = ${l}, R = ${r}; this centre stops.` : `Expansion stops at the ${l < 0 ? 'start' : 'end'} of the string.`,
      compare: inside ? { left: { label: `s[${l}]`, value: s[l] }, right: { label: `s[${r}]`, value: s[r] }, op: '≠', verdict: 'Mismatch: stop expanding this centre.' } : null })
  }

  push({ phase: 'init', activeLine: 2, message: `Start expanding around each centre of "${s}".`,
    why: `We do this step and repeat it until every centre of "${s}" has been expanded. Each centre grows outward while its two ends match. There are ${2 * n - 1} centres: one per character and one per gap.` })

  for (let center = 0; center < n; center++) {
    let l = center
    let r = center
    push({ phase: 'center-odd', activeLine: 4, center, l, r, message: `Centre ${center} ('${s[center]}'): odd expansion starts at L = R = ${center}.`,
      why: `Odd palindromes are centred on one character. Centre ${center} is '${s[center]}', so L and R both start on it and the first test is that character against itself.` })
    while (l >= 0 && r < n && s[l] === s[r]) {
      found.push([l, r])
      count++
      push({ phase: 'expand-odd', activeLine: 6, center, l, r, message: `"${s.slice(l, r + 1)}" (${l}..${r}) is a palindrome: count ${count}.`,
        why: `s[${l}] = '${s[l]}' and s[${r}] = '${s[r]}' match, so "${s.slice(l, r + 1)}" reads the same both ways and counts. L moves left and R moves right to test a longer one.`,
        compare: { left: { label: `s[${l}]`, value: s[l] }, right: { label: `s[${r}]`, value: s[r] }, op: '=', verdict: 'Match: count it and widen.' } })
      l--
      r++
    }
    stop('expand-odd', 5, center, l, r, false)

    l = center
    r = center + 1
    push({ phase: 'center-even', activeLine: 7, center, l, r, isEven: true,
      message: r < n ? `Centre between ${center} and ${r}: even expansion starts at L = ${l}, R = ${r}.`
        : `Centre after ${center} has no right neighbour, so no even palindrome starts here.`,
      why: r < n
        ? `Even palindromes sit between two neighbours. For centre ${center}, L = ${l} and R = ${r}, and those two characters are compared next.`
        : `Centre ${center} is the last character, so there is no right neighbour and no even palindrome can start here.` })
    while (l >= 0 && r < n && s[l] === s[r]) {
      found.push([l, r])
      count++
      push({ phase: 'expand-even', activeLine: 9, center, l, r, isEven: true, message: `"${s.slice(l, r + 1)}" (${l}..${r}) is an even palindrome: count ${count}.`,
        why: `s[${l}] = '${s[l]}' and s[${r}] = '${s[r]}' match, so the even palindrome "${s.slice(l, r + 1)}" counts. Both pointers move outward.`,
        compare: { left: { label: `s[${l}]`, value: s[l] }, right: { label: `s[${r}]`, value: s[r] }, op: '=', verdict: 'Match: count it and widen.' } })
      l--
      r++
    }
    stop('expand-even', 8, center, l, r, true)
  }

  push({ phase: 'done', activeLine: 10, message: `Done. ${count} palindromic substrings (counted by position).`,
    why: `The loop stops here because every centre has been expanded. The count of ${count} is the number of palindromic substrings, counted by position.` })
  return { input: s, result: count, frames }
}

export const code = [
  'FUNCTION countSubstrings(s)',
  '  count ← 0',
  '  FOR center ← 0 TO length(s) − 1',
  '    l ← center; r ← center                    (odd length)',
  '    WHILE l ≥ 0 AND r < length(s) AND s[l] = s[r]',
  '      count ← count + 1; l ← l − 1; r ← r + 1',
  '    l ← center; r ← center + 1                (even length)',
  '    WHILE l ≥ 0 AND r < length(s) AND s[l] = s[r]',
  '      count ← count + 1; l ← l − 1; r ← r + 1',
  '  RETURN count',
]

export const python = `def count_substrings(s):
    count = 0
    for center in range(len(s)):
        l, r = center, center
        while l >= 0 and r < len(s) and s[l] == s[r]:
            count += 1
            l -= 1
            r += 1
        l, r = center, center + 1
        while l >= 0 and r < len(s) and s[l] == s[r]:
            count += 1
            l -= 1
            r += 1
    return count`

// Pseudocode line -> Python line for each line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 9, 8: 10, 9: 11, 10: 14 }
