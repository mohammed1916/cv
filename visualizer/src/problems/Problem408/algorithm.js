// Two pointers: the word pointer i and the abbreviation pointer j move together.
// A digit run skips that many word letters; a letter must equal the word letter at i.

export const phases = [
  { id: 'init', label: 'Start', description: 'Point at word[0] and abbr[0].' },
  { id: 'check', label: 'Check abbr character', description: 'Decide whether abbr[j] starts a skip count (digit) or must match a letter.' },
  { id: 'read_number', label: 'Read skip count', description: 'Read the whole digit run as one number. A run that starts with 0 is invalid.' },
  { id: 'skip', label: 'Skip letters', description: 'Move the word pointer forward past the skipped letters.' },
  { id: 'match', label: 'Match letter', description: 'The abbreviation letter matched word[i], so both pointers advance.' },
  { id: 'done', label: 'Verdict', description: 'Valid only if the abbreviation is used up and the word pointer is exactly at the end.' },
]

// Official-style constraints as applied here: the word uses lowercase letters, and the
// abbreviation uses lowercase letters and digits. Length limits are a visual limit only.
const VISUAL_LIMIT = 40

export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim())
  if (lines.length < 2 || lines[0] === '' || lines[1] === '') {
    throw new Error('Enter the word on the first line and the abbreviation on the second line.')
  }
  const [word, abbr] = lines
  if (!/^[a-z]+$/.test(word)) throw new Error('The word must use lowercase letters only.')
  if (!/^[a-z0-9]+$/.test(abbr)) throw new Error('The abbreviation must use lowercase letters and digits only.')
  if (word.length > VISUAL_LIMIT) throw new Error(`Visual limit: the word can have at most ${VISUAL_LIMIT} letters for the playback.`)
  return { word, abbr }
}

export function buildTrace({ word, abbr }) {
  const frames = []
  const skips = []
  let i = 0
  let j = 0
  let matched = ''

  const push = fields => frames.push({
    i,
    j,
    matched,
    skips: skips.map(span => ({ ...span })),
    digits: '',
    number: null,
    verdict: null,
    ...fields,
  })

  const finish = (valid, activeLine, message) => {
    push({ phase: 'done', activeLine, message, verdict: valid })
    return { input: { word, abbr }, result: valid, frames }
  }

  push({ phase: 'init', activeLine: 2, message: 'Start with i = 0 in the word and j = 0 in the abbreviation.' })

  while (j < abbr.length) {
    push({ phase: 'check', activeLine: 4, message: /[0-9]/.test(abbr[j])
      ? `abbr[${j}] = '${abbr[j]}' is a digit, so it starts a skip count.`
      : `abbr[${j}] = '${abbr[j]}' is a letter, so it must match word[${i}].` })

    if (/[0-9]/.test(abbr[j])) {
      if (abbr[j] === '0') return finish(false, 5, `abbr[${j}] is '0'. A skip count cannot start with zero.`)

      const start = j
      while (j < abbr.length && /[0-9]/.test(abbr[j])) j++
      const digits = abbr.slice(start, j)
      const num = Number(digits)
      push({ phase: 'read_number', activeLine: 6, message: `Read the digits "${digits}" as ${num}.`, digits, number: num })

      const from = i
      i += num
      if (i > word.length) {
        push({ phase: 'skip', activeLine: 8, message: `Skipping ${num} from word index ${from} passes the end of the word (length ${word.length}).`, digits, number: num })
        return finish(false, 8, `Word index ${i} is beyond the word. The abbreviation is invalid.`)
      }
      skips.push({ from, to: i })
      push({ phase: 'skip', activeLine: 7, message: `Skip word[${from}..${i - 1}], so i is now ${i}.`, digits, number: num })
    } else {
      if (i >= word.length) return finish(false, 11, `The word is used up, but abbr[${j}] = '${abbr[j]}' still needs a letter.`)
      if (word[i] !== abbr[j]) {
        return finish(false, 11, `word[${i}] = '${word[i]}' does not match abbr[${j}] = '${abbr[j]}'.`)
      }
      matched += abbr[j]
      i += 1
      j += 1
      push({ phase: 'match', activeLine: 10, message: `Letters agree at '${matched.at(-1)}'. Advance both pointers.` })
    }
  }

  if (i === word.length) return finish(true, 12, 'Both pointers reached the end together. Valid.')
  return finish(false, 12, `The abbreviation is used up at word index ${i}, but the word has ${word.length} letters.`)
}

// Pseudocode with 1-based line numbers. Every activeLine used above has an entry.
export const code = [
  'FUNCTION validWordAbbreviation(word, abbr)',
  '  i ← 0 (word pointer), j ← 0 (abbr pointer)',
  '  WHILE j < length(abbr)',
  '    IF abbr[j] is a digit THEN',
  '      IF abbr[j] = "0" THEN RETURN false',
  '      read the whole digit run as num; move j past it',
  '      i ← i + num',
  '      IF i > length(word) THEN RETURN false',
  '    ELSE IF i < length(word) AND word[i] = abbr[j] THEN',
  '      i ← i + 1, j ← j + 1',
  '    ELSE RETURN false',
  '  RETURN i = length(word)',
]

export const python = `def valid_word_abbreviation(word, abbr):
    i = 0
    j = 0
    while j < len(abbr):
        if abbr[j].isdigit():
            if abbr[j] == '0':
                return False
            num = 0
            while j < len(abbr) and abbr[j].isdigit():
                num = num * 10 + int(abbr[j])
                j += 1
            i += num
            if i > len(word):
                return False
        elif i < len(word) and word[i] == abbr[j]:
            i += 1
            j += 1
        else:
            return False
    return i == len(word)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 8, 7: 12, 8: 13, 9: 15, 10: 16, 11: 19, 12: 20 }
