// Reverse the order of words in a character array, in place: reverse the whole array,
// then reverse each word back. The trace shows every swap, so both passes are visible.

export const phases = [
  { id: 'init', label: 'Start', description: 'The array holds the words with single spaces between them.' },
  { id: 'reverseAll', label: 'Reverse all', description: 'Swap characters from both ends toward the middle, which reverses the whole array.' },
  { id: 'scan', label: 'Find words', description: 'Walk i to the next space (or the end) to mark a word boundary.' },
  { id: 'reverseWord', label: 'Reverse word', description: 'Swap the word back into its own letter order.' },
  { id: 'done', label: 'Complete', description: 'Every word is back in its own order, and the words now run in reverse.' },
]

// Accepts a plain string or a JSON array of one-character strings.
// Visual limit: the array holds lowercase letters and single spaces, with words separated by one space.
// Official constraints (unverified here): 1 <= length <= 100000, no leading or trailing space, single spaces between words.
export function parseInput(text) {
  // Spaces are meaningful here, so only the line ending is removed from plain text.
  const raw = String(text ?? '').replace(/\r?\n$/, '')
  let chars
  if (raw.trimStart().startsWith('[')) {
    let value
    try {
      value = JSON.parse(raw.trim())
    } catch {
      throw new Error('An array input must be valid JSON of one-character strings.')
    }
    if (!Array.isArray(value) || value.some(ch => typeof ch !== 'string' || ch.length !== 1)) {
      throw new Error('An array input must contain one-character strings.')
    }
    chars = value
  } else {
    chars = [...raw.replace(/^"(.*)"$/, '$1')]
  }
  if (chars.length === 0) throw new Error('The text must not be empty.')
  if (chars.length > 100000) throw new Error('The text may have at most 100000 characters.')
  if (chars.some(ch => !/^[a-z ]$/.test(ch))) throw new Error('Use only lowercase letters and spaces.')
  if (chars[0] === ' ' || chars[chars.length - 1] === ' ') throw new Error('The text must not start or end with a space.')
  if (chars.some((ch, i) => ch === ' ' && chars[i + 1] === ' ')) throw new Error('Separate words with exactly one space.')
  return chars
}

export function buildTrace(chars) {
  const frames = []
  const arr = [...chars]
  const n = arr.length

  const snapshot = fields => frames.push({
    left: null, right: null, i: null, start: null, wordRange: null, swapped: null, why: null, compare: null,
    ...fields,
    arr: [...arr],
  })

  // Reverses arr[left..right] in place and records each swap. `scope` names the pass for the phase.
  function reverseRange(left, right, phase, scope) {
    const whole = phase === 'reverseAll'
    snapshot({ phase, left, right, activeLine: 9, wordRange: scope,
      why: whole
        ? `We reverse the whole array first, so the ${n} characters run from index ${left} to ${right}. Every word ends up backwards, and the words are in reverse order.`
        : `The word from ${scope[0]} to ${scope[1]} is backwards now. Reversing just this range puts its letters back in order.`,
      compare: { left: { label: 'Left index', value: left }, right: { label: 'Right index', value: right }, op: left < right ? '<' : '>=',
        verdict: left < right ? 'Two or more characters are left, so swap them.' : 'The pointers have met, so this range is finished.' },
      message: `${whole ? 'Reverse the whole array' : `Reverse the word at ${scope[0]}..${scope[1]}`}: left ${left}, right ${right}.` })
    while (left < right) {
      const tmp = arr[left]
      arr[left] = arr[right]
      arr[right] = tmp
      snapshot({ phase, left, right, activeLine: 11, wordRange: scope, swapped: [left, right],
        why: `The left pointer at ${left} and the right pointer at ${right} hold the two ends of this range. Swapping them moves the outer letters inward, then the pointers step toward the middle.`,
        message: `Swap '${arr[right]}' and '${arr[left]}' at ${left} and ${right}.` })
      left += 1
      right -= 1
    }
  }

  snapshot({ phase: 'init', left: null, right: null, activeLine: 1,
    why: `We do this step and repeat it until the scan reaches the end of the text, so every word is reversed back once. The array holds ${n} characters, and the first pass reverses all of them.`,
    message: `Array of ${n} characters. Reverse everything, then fix each word.` })
  reverseRange(0, n - 1, 'reverseAll', null)

  let start = 0
  for (let i = 0; i <= n; i++) {
    const boundary = i === n || arr[i] === ' '
    const compare = i === n
      ? { left: { label: 'Position i', value: i }, right: { label: 'Length', value: n }, op: '=', verdict: 'Past the last character, so the last word ends here.' }
      : { left: { label: `Character at ${i}`, value: arr[i] === ' ' ? '␣' : arr[i] }, right: { label: 'Space', value: '␣' }, op: boundary ? '=' : '!=',
        verdict: boundary ? 'A space ends the word, so reverse it.' : 'Not a space, so the word continues.' }
    snapshot({ phase: 'scan', i, start, activeLine: 5, wordRange: null, compare,
      why: boundary
        ? `Position ${i} ends the word that began at ${start}. That word is now complete, so it can be reversed back.`
        : `Position ${i} holds "${arr[i]}", which is inside the word that began at ${start}. Keep moving right.`,
      message: boundary ? `Position ${i} ends a word that began at ${start}.` : `Position ${i} is inside a word; keep scanning.` })
    if (boundary) {
      reverseRange(start, i - 1, 'reverseWord', [start, i - 1])
      start = i + 1
      snapshot({ phase: 'scan', i, start, activeLine: 7, wordRange: null,
        why: `The space at ${i} separates two words, so the next word starts at ${start}.`,
        message: `Next word starts at ${start}.` })
    }
  }

  const result = arr.join('')
  snapshot({ phase: 'done', activeLine: 8,
    why: `The loop stops here because every position from 0 to ${n} has been scanned and each word has been reversed back. The text is now "${result}".`,
    message: `Done: "${result}".` })
  return { input: chars.join(''), result, frames }
}

export const code = [
  'PROCEDURE reverseWords(s)',
  '  reverseRange(s, 0, length(s) - 1)',
  '  start ← 0',
  '  FOR i ← 0 TO length(s) DO',
  '    IF i = length(s) OR s[i] = \' \' THEN',
  '      reverseRange(s, start, i - 1)',
  '      start ← i + 1',
  '  RETURN s',
  'PROCEDURE reverseRange(s, left, right)',
  '  WHILE left < right DO',
  '    SWAP s[left] AND s[right]',
  '    left ← left + 1, right ← right − 1',
]

export const python = `def reverse_words(s):
    def reverse_range(left, right):
        while left < right:
            s[left], s[right] = s[right], s[left]
            left += 1
            right -= 1
    reverse_range(0, len(s) - 1)
    start = 0
    for i in range(len(s) + 1):
        if i == len(s) or s[i] == ' ':
            reverse_range(start, i - 1)
            start = i + 1
    return s`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 7, 3: 8, 4: 9, 5: 10, 6: 11, 7: 12, 8: 13, 9: 2, 10: 3, 11: 4, 12: 5 }
