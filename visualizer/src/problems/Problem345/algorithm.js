// Two pointers move inward: each pointer stops on a vowel, then the pair is swapped.
// Consonants never move, so only the vowel subsequence is reversed.

export const VOWELS = new Set('aeiouAEIOU')

export const phases = [
  { id: 'init', label: 'Start', description: 'Split the string into characters and place left at the start and right at the end.' },
  { id: 'move_left', label: 'Move left', description: 'The character under left is not a vowel, so advance left.' },
  { id: 'move_right', label: 'Move right', description: 'The character under right is not a vowel, so move right back.' },
  { id: 'found', label: 'Vowel pair', description: 'Both pointers sit on vowels and left is still before right.' },
  { id: 'swap', label: 'Swap', description: 'Exchange the two vowels. Consonants keep their positions.' },
  { id: 'advance', label: 'Advance both', description: 'Move both pointers one step inward to look for the next pair.' },
  { id: 'done', label: 'Complete', description: 'Every vowel pair has been exchanged; join the characters.' },
]

// Official constraints: 1 <= s.length <= 3 * 10^5 and s is printable ASCII.
// VISUAL LIMIT (not an official rule): the diagram keeps a snapshot per step, so it shows at most 60 characters.
export const VISUAL_MAX_LENGTH = 60

export function parseInput(text) {
  const s = String(text ?? '').replace(/\r?\n$/, '')
  if (s.length === 0) throw new Error('Enter a non-empty string.')
  if (!/^[\x20-\x7e]+$/.test(s)) throw new Error('The string must use printable ASCII characters only.')
  if (s.length > VISUAL_MAX_LENGTH) {
    throw new Error(`Visual limit: this diagram shows at most ${VISUAL_MAX_LENGTH} characters. The official length is larger.`)
  }
  return s
}

export function buildTrace(s) {
  const chars = [...s]
  const frames = []
  const swapped = []
  let left = 0
  let right = chars.length - 1

  const snapshot = (phase, activeLine, message, pair = null, extra = {}) => ({
    phase, activeLine, message, chars: [...chars], left, right, pair, swapped: [...swapped], ...extra,
  })

  frames.push(snapshot('init', 3, `Start with left=${left} and right=${right}.`, null, { why: `We move two pointers inward and repeat until they meet. The pointers start at index ${left} and index ${right}, the two ends.` }))
  while (left < right) {
    while (left < right && !VOWELS.has(chars[left])) {
      frames.push(snapshot('move_left', 5, `left=${left}: '${chars[left]}' is not a vowel, advance left.`, null, { why: `The character at left (${left}) is '${chars[left]}', which is not a vowel. Only vowels move, so left steps right.` }))
      left += 1
    }
    while (left < right && !VOWELS.has(chars[right])) {
      frames.push(snapshot('move_right', 6, `right=${right}: '${chars[right]}' is not a vowel, move right back.`, null, { why: `The character at right (${right}) is '${chars[right]}', which is not a vowel. It stays put, so right steps left.` }))
      right -= 1
    }
    if (left < right) {
      frames.push(snapshot('found', 7, `Vowels found at ${left} and ${right}: '${chars[left]}' and '${chars[right]}'.`, [left, right], { compare: { left: { label: 'left', value: left }, right: { label: 'right', value: right }, op: '<', verdict: 'Both pointers sit on vowels and left is still before right, so the pair is swapped.' }, why: `Both ends are vowels: '${chars[left]}' at ${left} and '${chars[right]}' at ${right}. Left is still before right, so this pair is valid.` }))
      const tmp = chars[left]
      chars[left] = chars[right]
      chars[right] = tmp
      swapped.push(left, right)
      frames.push(snapshot('swap', 8, `Swap positions ${left} and ${right}: now '${chars[left]}' and '${chars[right]}'.`, [left, right], { why: `Swapping the two vowels reverses their order. The consonants between them do not move.` }))
      left += 1
      right -= 1
      frames.push(snapshot('advance', 8, `Advance both pointers: left=${left}, right=${right}.`, null, { why: `Both pointers move one step inward to left=${left} and right=${right}, so the next vowel pair can be searched.` }))
    }
  }

  const result = chars.join('')
  frames.push({ ...snapshot('done', 9, `Done: "${result}".`, null, { why: `The loop stops here because left and right have met or crossed, so no vowel pair is left. The vowels are reversed and the string is rebuilt.` }), left: null, right: null })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION reverseVowels(s)',
  '  chars ← characters of s; vowels ← the ten vowel letters',
  '  left ← 0; right ← length(chars) − 1',
  '  WHILE left < right',
  '    WHILE left < right AND chars[left] is not a vowel: left ← left + 1',
  '    WHILE left < right AND chars[right] is not a vowel: right ← right − 1',
  '    IF left < right THEN',
  '      swap chars[left] and chars[right]; then left ← left + 1, right ← right − 1',
  '  RETURN join(chars)',
]

export const python = `def reverse_vowels(s: str) -> str:
    vowels = set("aeiouAEIOU")
    chars = list(s)
    left, right = 0, len(chars) - 1
    while left < right:
        while left < right and chars[left] not in vowels:
            left += 1
        while left < right and chars[right] not in vowels:
            right -= 1
        if left < right:
            chars[left], chars[right] = chars[right], chars[left]
            left += 1
            right -= 1
    return "".join(chars)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 3, 3: 4, 4: 5, 5: 6, 6: 8, 7: 10, 8: 11, 9: 14 }
