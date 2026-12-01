// Split at spaces, reverse each piece in place, and join the pieces with the same spaces.
export const phases = [
  { id: 'split', label: 'Split at spaces', description: 'Cut the string at each space so every word becomes one list item, in order.' },
  { id: 'iterate', label: 'Next word', description: 'Take the next word from the list, left to right.' },
  { id: 'reverse', label: 'Reverse word', description: 'Reverse the characters inside the current word.' },
  { id: 'append', label: 'Collect', description: 'Append the reversed word to the output list.' },
  { id: 'join', label: 'Join', description: 'Join the reversed words with spaces, restoring the original separators.' },
  { id: 'done', label: 'Complete', description: 'Return the rebuilt string.' },
]

// Official constraints (checked against the local reference): 1 to 50000 characters,
// printable ASCII only, and no leading or trailing space.
const OFFICIAL_LIMIT = 50000
// Visual limit: the step view copies the word list into every frame, so it shows at most 300 characters.
export const VISUAL_CHARACTER_LIMIT = 300

export function parseInput(text) {
  const s = String(text ?? '')
  if (s.length < 1 || s.length > OFFICIAL_LIMIT) throw new Error(`s must have between 1 and ${OFFICIAL_LIMIT} characters.`)
  if (!/^[\x20-\x7e]+$/.test(s)) throw new Error('s must contain only printable ASCII characters.')
  if (s.startsWith(' ') || s.endsWith(' ')) throw new Error('s must not start or end with a space.')
  if (s.length > VISUAL_CHARACTER_LIMIT) throw new Error(`Visual limit: the step view shows at most ${VISUAL_CHARACTER_LIMIT} characters.`)
  return s
}

export function buildTrace(s) {
  const frames = []
  const words = s.split(' ')
  const reversedWords = []
  const snap = fields => frames.push({ why: null, compare: null, ...fields, words: [...words], reversedWords: [...reversedWords] })

  snap({ phase: 'split', activeLine: 2, index: -1, word: null, reversed: null, joined: null,
    why: `The string has ${words.length} word(s) separated by ${words.length - 1} space(s). Splitting at every space gives one list item per word, and the loop below will visit them in order.`,
    message: `Split the string into ${words.length} piece(s) at each space.` })

  words.forEach((word, index) => {
    snap({ phase: 'iterate', activeLine: 4, index, word, reversed: null, joined: null,
      why: `The loop takes word ${index + 1} of ${words.length}, "${word}". Each word is handled on its own, so the spaces between words stay where they are.`,
      message: `Word ${index + 1} of ${words.length}: "${word}".` })
    const reversed = word.split('').reverse().join('')
    snap({ phase: 'reverse', activeLine: 5, index, word, reversed, joined: null,
      why: `Reversing "${word}" puts its last character first. The result "${reversed}" is the word with its letters in the opposite order, and its length is still ${word.length}.`,
      message: `Reverse "${word}" to "${reversed}".` })
    reversedWords.push(reversed)
    snap({ phase: 'append', activeLine: 6, index, word, reversed, joined: null,
      why: `"${reversed}" is stored at position ${index} of the output list, so the final word order matches the input word order.`,
      message: `Append "${reversed}" to the output list.` })
  })

  const result = reversedWords.join(' ')
  snap({ phase: 'join', activeLine: 7, index: words.length, word: null, reversed: null, joined: result,
    why: `All ${words.length} words are reversed and stored. Joining them with single spaces restores the original separators, so the loop has ended and no word is left.`,
    message: `Join the ${reversedWords.length} reversed piece(s) with the original spaces.` })
  snap({ phase: 'done', activeLine: 7, index: words.length, word: null, reversed: null, joined: result,
    why: `The loop has finished and the joined string is the answer, "${result}". Nothing else needs to change.`,
    result, message: `Done: "${result}".` })
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION reverseWords(s)',
  '  words ← split s at each space',
  '  reversedWords ← empty list',
  '  FOR EACH word IN words',
  '    reversed ← characters of word in reverse order',
  '    APPEND reversed TO reversedWords',
  '  RETURN reversedWords joined with spaces',
]

export const python = `def reverse_words(s):
    words = s.split(' ')
    reversed_words = []
    for word in words:
        reversed_word = word[::-1]
        reversed_words.append(reversed_word)
    return ' '.join(reversed_words)`

// Pseudocode line -> Python line; both have the same seven-line shape.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7 }
