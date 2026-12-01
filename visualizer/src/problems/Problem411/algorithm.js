// Depth-first search over abbreviations. Each step either keeps the next letter or replaces
// a run of letters with its length. A finished abbreviation is kept only if no dictionary
// word of the same length matches it, and the shortest kept abbreviation is the answer.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with no pieces and word position 0. The best answer is not found yet.' },
  { id: 'choose', label: 'Choose a piece', description: 'Keep the next letter, or replace a run of letters by its length. Two numbers never sit side by side.' },
  { id: 'prune', label: 'Prune', description: 'The partial abbreviation is already at least as long as the best answer, so no completion can win.' },
  { id: 'candidate', label: 'Complete candidate', description: 'Every letter is kept or replaced, so the abbreviation is complete. Check it against the dictionary.' },
  { id: 'match', label: 'Check dictionary word', description: 'A dictionary word of the same length that agrees with every kept letter makes the candidate ambiguous.' },
  { id: 'found', label: 'New best', description: 'No dictionary word matches the candidate, and it is shorter than the best so far.' },
  { id: 'done', label: 'Answer', description: 'The search is exhausted. The best candidate is the shortest unique abbreviation.' },
]

// Visual limit only: the search tree grows quickly, so the playback is capped.
// The solver itself accepts longer words and dictionaries.
export const VISUAL_WORD_LIMIT = 8
export const VISUAL_DICTIONARY_LIMIT = 12

export function parseInput(text) {
  const lines = String(text ?? '').split('\n').map(line => line.trim()).filter(line => line !== '')
  if (lines.length === 0) throw new Error('Enter the word on the first line, then dictionary words one per line.')
  const [word, ...dictionary] = lines
  if (!/^[a-z]+$/.test(word)) throw new Error('The word must use lowercase letters only.')
  if (dictionary.some(entry => !/^[a-z]+$/.test(entry))) throw new Error('Dictionary words must use lowercase letters only.')
  if (word.length > VISUAL_WORD_LIMIT) throw new Error(`Visual limit: the word can have at most ${VISUAL_WORD_LIMIT} letters for the playback.`)
  if (dictionary.length > VISUAL_DICTIONARY_LIMIT) throw new Error(`Visual limit: at most ${VISUAL_DICTIONARY_LIMIT} dictionary words for the playback.`)
  return { word, dictionary }
}

// True when the abbreviation (letters and digit runs) describes a word of the target's length
// that agrees with the target at every letter position.
function matches(abbr, target) {
  let a = 0
  let b = 0
  while (a < abbr.length) {
    if (/[0-9]/.test(abbr[a])) {
      let num = 0
      while (a < abbr.length && /[0-9]/.test(abbr[a])) {
        num = num * 10 + Number(abbr[a])
        a++
      }
      b += num
    } else {
      if (b >= target.length || target[b] !== abbr[a]) return false
      a++
      b++
    }
  }
  return b === target.length
}

export function buildTrace({ word, dictionary }) {
  const frames = []
  const n = word.length
  let best = null

  const record = ({ pieces = [], ...fields }) => frames.push({
    i: -1,
    candidate: null,
    dictIndex: -1,
    dictWord: null,
    conflict: null,
    run: null,
    why: null,
    compare: null,
    ...fields,
    pieces: [...pieces],
    best,
  })

  function explore(i, pieces) {
    const text = pieces.join('')
    if (best !== null && text.length >= best.length) {
      record({ phase: 'prune', activeLine: 4, i, pieces, message: `"${text}" is already at least as long as the best "${best}".`,
        why: `"${text}" has length ${text.length}, which is not shorter than the best "${best}" (length ${best.length}). Any completion only adds more pieces, so this branch is cut off.`,
        compare: { left: { label: 'Current length', value: text.length }, right: { label: 'Best length', value: best.length }, op: '>=', verdict: 'Not shorter, so this branch is pruned.' } })
      return
    }

    if (i === n) {
      record({ phase: 'candidate', activeLine: 6, i, pieces, candidate: text, message: `Complete candidate "${text}". Check it against the dictionary.`,
        why: `Every letter of the word is now kept or replaced, so "${text}" is a complete abbreviation. It can become the best answer only if no dictionary word also fits it.` })
      for (let index = 0; index < dictionary.length; index++) {
        const conflict = matches(text, dictionary[index])
        record({ phase: 'match', activeLine: 7, i, pieces, candidate: text, dictIndex: index, dictWord: dictionary[index], conflict,
          message: conflict
            ? `"${dictionary[index]}" also fits "${text}", so the candidate is not unique.`
            : `"${dictionary[index]}" does not fit "${text}".`,
          why: conflict
            ? `"${dictionary[index]}" has the same length as the word and agrees with every kept letter of "${text}". The candidate could mean that word, so it is rejected.`
            : `"${dictionary[index]}" disagrees with "${text}" somewhere, so it does not hide the word. We check the next dictionary word.`,
          compare: { left: { label: 'Dictionary word', value: dictionary[index] }, right: { label: 'Candidate', value: text }, op: conflict ? '==' : '!=', verdict: conflict ? 'They agree, so the candidate is ambiguous.' : 'They disagree, so this is not a conflict.' } })
        if (conflict) return
      }
      best = text
      record({ phase: 'found', activeLine: 7, i, pieces, candidate: text, message: `No dictionary word fits "${text}". New best length ${text.length}.`,
        why: `No dictionary word fits "${text}", so it identifies the word uniquely. It is shorter than the best so far, so it replaces the best.` })
      return
    }

    record({ phase: 'choose', activeLine: 9, i, pieces, message: `Keep the letter '${word[i]}' at position ${i}.`,
      why: `Keeping '${word[i]}' at position ${i} leaves the letter in the abbreviation. We then explore every choice for the rest of the word, starting at position ${i + 1}.` })
    explore(i + 1, [...pieces, word[i]])

    const endsWithNumber = pieces.length > 0 && /^[0-9]+$/.test(pieces[pieces.length - 1])
    if (!endsWithNumber) {
      for (let length = 1; length <= n - i; length++) {
        record({ phase: 'choose', activeLine: 12, i, pieces, run: length,
          message: `Replace the next ${length} letter${length === 1 ? '' : 's'} by "${length}".`,
          why: `Replacing ${length} letter${length === 1 ? '' : 's'} by "${length}" shortens the abbreviation. The previous piece is a letter, so the number does not touch another number.`,
          compare: { left: { label: 'Run length', value: length }, right: { label: 'Letters left', value: n - i }, op: '<=', verdict: 'Fits in the remaining word.' } })
        explore(i + length, [...pieces, String(length)])
      }
    }
  }

  record({ phase: 'init', activeLine: 2, i: 0, message: `Search abbreviations of "${word}" against ${dictionary.length} dictionary word${dictionary.length === 1 ? '' : 's'}.`,
    why: `We build abbreviations one piece at a time and repeat until every choice is explored, checking each finished one against the dictionary. The best answer starts empty, so nothing is kept yet.` })
  explore(0, [])
  record({ phase: 'done', activeLine: 14, i: n, message: best === null ? 'No abbreviation is unique for this dictionary.' : `Shortest unique abbreviation: "${best}".`,
    why: `The search stops here because every choice at every position has been explored or pruned. ${best === null ? 'No abbreviation is unique for this dictionary.' : `The shortest unique abbreviation is "${best}".`}` })
  return { input: { word, dictionary }, result: best, frames }
}

export const code = [
  'FUNCTION minAbbreviation(word, dictionary)',
  '  best ← none',
  '  FUNCTION explore(i, pieces)',
  '    IF best exists AND length(join(pieces)) ≥ length(best) THEN RETURN',
  '    IF i = length(word) THEN',
  '      candidate ← join(pieces)',
  '      IF no dictionary word matches candidate THEN best ← candidate',
  '      RETURN',
  '    explore(i + 1, pieces + [word[i]])',
  '    IF last piece is not a number THEN',
  '      FOR L ← 1 TO length(word) − i',
  '        explore(i + L, pieces + [L])',
  '  explore(0, empty list)',
  '  RETURN best',
]

export const python = `def min_abbreviation(word, dictionary):
    best = None
    def matches(abbr, target):
        a = 0
        b = 0
        while a < len(abbr):
            if abbr[a].isdigit():
                num = 0
                while a < len(abbr) and abbr[a].isdigit():
                    num = num * 10 + int(abbr[a])
                    a += 1
                b += num
            else:
                if b >= len(target) or target[b] != abbr[a]:
                    return False
                a += 1
                b += 1
        return b == len(target)
    def explore(i, pieces):
        nonlocal best
        if best is not None and len(''.join(pieces)) >= len(best):
            return
        if i == len(word):
            candidate = ''.join(pieces)
            if not any(matches(candidate, d) for d in dictionary):
                best = candidate
            return
        explore(i + 1, pieces + [word[i]])
        if not (pieces and pieces[-1].isdigit()):
            for length in range(1, len(word) - i + 1):
                explore(i + length, pieces + [str(length)])
    explore(0, [])
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 19, 4: 21, 5: 23, 6: 24, 7: 25, 8: 27, 9: 28, 10: 29, 11: 30, 12: 31, 13: 32, 14: 33 }
