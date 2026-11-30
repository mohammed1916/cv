// Two pointers: swap the characters at l and r, then move both inward until they meet.
// The middle character of an odd-length array never moves.

export const phases = [
  { id: 'init', label: 'Start', description: 'Place l at the first index and r at the last index.' },
  { id: 'compare', label: 'Check l < r', description: 'While l is left of r, there is a pair still to swap.' },
  { id: 'swap', label: 'Swap pair', description: 'Exchange s[l] and s[r] in place.' },
  { id: 'advance', label: 'Move pointers', description: 'Move l one step right and r one step left.' },
  { id: 'done', label: 'Complete', description: 'The pointers have met or crossed, so the array is reversed in place.' },
]

// Input is a JSON array of single printable ASCII characters, such as ["h","e","l","l","o"].
// Official constraints (verified against local-reference/leetcode/raw/reverse-string.json):
// 1 <= length <= 10^5 and each character is printable ASCII.
// VISUAL LIMIT: the step-by-step view accepts at most 60 characters.
export const VISUAL_CHAR_LIMIT = 60

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be a JSON array of characters such as ["h","e","l","l","o"].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON array.')
  if (value.length < 1 || value.length > 100000) throw new Error('The array must have between 1 and 100000 characters.')
  for (const ch of value) {
    if (typeof ch !== 'string' || ch.length !== 1 || ch.charCodeAt(0) < 32 || ch.charCodeAt(0) > 126) {
      throw new Error('Each element must be a single printable ASCII character.')
    }
  }
  if (value.length > VISUAL_CHAR_LIMIT) {
    throw new Error(`Visual limit: the step-by-step view accepts at most ${VISUAL_CHAR_LIMIT} characters.`)
  }
  return value
}

export function buildTrace(chars) {
  const frames = []
  const arr = [...chars]
  let l = 0
  let r = arr.length - 1
  const emit = fields => frames.push({ arr: [...arr], l, r, swapped: null, done: false, ...fields })

  emit({ phase: 'init', activeLine: 2, why: `We swap the outer pair, then move inward, and repeat until the pointers meet. Here the ends are index ${l} and index ${r}.`, message: `Place l = ${l} at the start and r = ${r} at the end.` })

  while (l < r) {
    emit({ phase: 'compare', activeLine: 3, compare: { left: { label: 'l', value: l }, right: { label: 'r', value: r }, op: '<', verdict: 'l is still left of r, so a pair is left to swap.' }, why: `The loop checks l < r. ${l} < ${r} is true, so the characters at ${l} and ${r} are still an unswapped pair.`, message: `l = ${l} < r = ${r}: a pair is left to swap.` })
    const left = arr[l]
    const right = arr[r]
    arr[l] = right
    arr[r] = left
    emit({ phase: 'swap', activeLine: 4, swapped: [l, r], why: `Swap the pair at ${l} and ${r}. The character '${left}' moves to index ${r} and '${right}' moves to index ${l}, so both are now in reversed positions.`, message: `Swap s[${l}] = '${left}' with s[${r}] = '${right}'.` })
    l += 1
    r -= 1
    emit({ phase: 'advance', activeLine: 6, why: `Both pointers move one step inward, to l = ${l} and r = ${r}, so the next outer pair can be checked.`, message: `Move to l = ${l}, r = ${r}.` })
  }

  emit({ phase: 'done', activeLine: 3, done: true, compare: { left: { label: 'l', value: l }, right: { label: 'r', value: r }, op: '>=', verdict: 'The pointers have met or crossed, so nothing is left to swap.' }, why: `The loop stops here because l = ${l} is no longer less than r = ${r}. Every pair has been swapped, so the array is reversed.`, message: `l = ${l} ≥ r = ${r}: finished. The array is reversed.` })
  return { input: chars, result: arr, frames }
}

// One pseudocode line per Python line, so frame line numbers match both views.
export const code = [
  'FUNCTION reverseString(s)',
  '  l ← 0, r ← length(s) − 1',
  '  WHILE l < r',
  '    SWAP s[l] and s[r]',
  '    l ← l + 1',
  '    r ← r − 1',
]

export const python = `def reverse_string(s):
    l, r = 0, len(s) - 1
    while l < r:
        s[l], s[r] = s[r], s[l]
        l += 1
        r -= 1`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
