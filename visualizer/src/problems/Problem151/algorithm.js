// Two-pointer word extraction, then reverse the word list and join with single spaces.
// Official constraints: 1 <= length <= 10^4, letters, digits and spaces only, at least one word.
// Visual limit (not a solver limit): at most 60 characters, so every character fits in the strip.
export const VISUAL_LENGTH_LIMIT = 60

export const phases = [
  { id: 'setup', label: 'Set up', description: 'Start with an empty list of words and a cursor at the beginning of the text.' },
  { id: 'skip', label: 'Skip spaces', description: 'Spaces separate words but are never part of one, so the cursor moves past them.' },
  { id: 'scan', label: 'Scan a word', description: 'Move the end pointer j to the next space. The characters from i up to j form one word.' },
  { id: 'append', label: 'Save word', description: 'Copy the word s[i..j) into the list, then start the next search at j.' },
  { id: 'reverse', label: 'Reverse the order', description: 'The list is reversed, so the last word becomes the first.' },
  { id: 'join', label: 'Join', description: 'Join the words with exactly one space between them.' },
  { id: 'done', label: 'Complete', description: 'Return the reversed sentence.' },
]

export function parseInput(text) {
  if (typeof text !== 'string') throw new Error('Enter a sentence made of letters, digits and spaces.')
  if (text.length > VISUAL_LENGTH_LIMIT) throw new Error(`Visual limit: keep the text to ${VISUAL_LENGTH_LIMIT} characters (the solver itself allows 10^4).`)
  if (!/^[A-Za-z0-9 ]*$/.test(text)) throw new Error('Use only English letters, digits and spaces.')
  if (!/[^ ]/.test(text)) throw new Error('Enter at least one word.')
  return text
}

export function buildTrace(s) {
  const frames = []
  const words = []
  // The reason for each frame, built from that frame's own pointer and word values.
  const whyFor = (phase, i, j) => {
    switch (phase) {
      case 'setup': return `The text has ${s.length} characters, so the cursor i starts at index 0 and the word list is empty.`
      case 'skip': return `s[${i}] is a space, and a space is never part of a word, so i moves on to index ${i + 1}.`
      case 'scan': return j === i
        ? `A word starts at index ${i} with "${s[i]}", so j begins there and walks right to find where it ends.`
        : j < s.length && s[j] === ' '
          ? `j stopped at index ${j} because that is a space, so the word is s[${i}..${j}).`
          : `s[${j - 1}] is not a space, so the word continues and j moves on to ${j}.`
      case 'append': return `The word spans indices ${i} to ${j - 1}, so it is saved as one item before i moves to ${j}.`
      case 'reverse': return `Reversing the ${words.length} saved words puts "${words[0]}" first and "${words.at(-1)}" last.`
      case 'join': return `Joining the ${words.length} reversed words with one space between each pair gives one sentence.`
      case 'done': return `Nothing is left to read, so the joined sentence "${words.join(' ')}" is the answer.`
      default: return ''
    }
  }
  // Compare the character under the pointer with a space on skip and scan frames.
  const compareAt = (phase, i, j) => {
    if (phase === "skip") return { left: { label: `s[${i}]`, value: s[i] }, right: { label: "Space", value: " " }, op: "===", verdict: "A space, so skip it." }
    if (phase === "scan" && j < s.length) return { left: { label: `s[${j}]`, value: s[j] }, right: { label: "Space", value: " " }, op: "!==", verdict: s[j] === " " ? "A space, so the word ends." : "Not a space, so the word continues." }
    return null
  }
  const snap = (phase, activeLine, message, i = -1, j = -1) => frames.push({
    phase, activeLine, message, i, j, words: [...words], current: i >= 0 && j > i ? s.slice(i, j) : null,
    why: whyFor(phase, i, j), compare: compareAt(phase, i, j),
  })

  snap('setup', 2, 'Start with an empty word list. The cursor i begins at the first character.', 0, 0)
  let i = 0
  while (i < s.length) {
    if (s[i] === ' ') {
      snap('skip', 5, `s[${i}] is a space, so move i forward.`, i, i)
      i += 1
      continue
    }
    let j = i
    snap('scan', 7, `A word starts at ${i}. Move j until it reaches a space or the end.`, i, j)
    while (j < s.length && s[j] !== ' ') {
      j += 1
      snap('scan', 7, `j moves to ${j}; s[${i}..${j}) is "${s.slice(i, j)}" so far.`, i, j)
    }
    words.push(s.slice(i, j))
    snap('append', 8, `Save the word "${s.slice(i, j)}" at position ${words.length - 1}.`, i, j)
    i = j
  }

  words.reverse()
  snap('reverse', 10, `Reverse the list: ${words.map(w => `"${w}"`).join(', ')}.`, s.length, s.length)
  const result = words.join(' ')
  snap('join', 11, `Join the words with single spaces: "${result}".`, s.length, s.length)
  snap('done', 11, `Result: "${result}".`, s.length, s.length)
  return { input: s, result, frames }
}

export const code = [
  'FUNCTION reverseWords(s)',
  '  words ← empty list',
  '  i ← 0',
  '  WHILE i < length(s)',
  '    IF s[i] is a space THEN',
  '      i ← i + 1, then continue',
  '    j ← i',
  '    WHILE j < length(s) AND s[j] is not a space: j ← j + 1',
  '    append s[i..j) TO words',
  '    i ← j',
  '  reverse(words)',
  '  RETURN words joined with single spaces',
]

export const python = `def reverse_words(s):
    words = []
    i = 0
    while i < len(s):
        if s[i] == ' ':
            i += 1
            continue
        j = i
        while j < len(s) and s[j] != ' ':
            j += 1
        words.append(s[i:j])
        i = j
    words.reverse()
    return ' '.join(words)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 9, 8: 11, 9: 12, 10: 13, 11: 14 }
