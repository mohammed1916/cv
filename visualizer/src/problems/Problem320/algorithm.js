// Backtracking over the word: each letter is either abbreviated (extends a pending count)
// or kept (the pending count is flushed as digits, then the letter is appended).
export const MAX_VISUAL_LENGTH = 6

export const phases = [
  { id: 'enter', label: 'Visit index', description: 'Enter the recursion at index i with the prefix built so far and the pending count.' },
  { id: 'choose-abbreviate', label: 'Abbreviate', description: 'Skip word[i] into the pending count, so the count grows by one.' },
  { id: 'choose-keep', label: 'Keep letter', description: 'Flush the pending count as digits, append word[i], and reset the count to zero.' },
  { id: 'record-result', label: 'Record', description: 'Every letter is decided: flush the pending count and store the abbreviation.' },
  { id: 'done', label: 'Complete', description: 'Return every recorded abbreviation.' },
]

// Authored visual limit: the trace has 2^n leaves, so the teaching view accepts at most six letters.
// Official bounds and the letter-only rule are not verified against the statement (see notes).
export function parseInput(text) {
  const word = String(text ?? '').trim()
  if (word.length === 0) throw new Error('Enter a non-empty word.')
  if (!/^[A-Za-z]+$/.test(word)) throw new Error('Use English letters only.')
  if (word.length > MAX_VISUAL_LENGTH) throw new Error(`Visual limit: at most ${MAX_VISUAL_LENGTH} letters keeps the 2^n trace readable.`)
  return word
}

const digitsOf = count => (count > 0 ? String(count) : '')

export function buildTrace(word) {
  const n = word.length
  const frames = []
  const results = []
  const decided = [] // decided[k] is 'abbr' or 'keep' for positions already fixed on the current path

  // Every frame gets its own copies, so seeking backward never shows a later decision or result.
  const charsAt = (i, current) => word.split('').map((ch, idx) => ({
    ch,
    idx,
    isCurrent: idx === i,
    state: idx < i ? decided[idx] : (idx === i && current ? current : 'pending'),
  }))
  const push = fields => frames.push({ ...fields, results: [...results] })

  function backtrack(i, prefix, count) {
    push({ phase: 'enter', activeLine: 4, index: i, partial: prefix, count, chars: charsAt(i, null), highlightResult: -1,
      recorded: null, why: i === 0 ? 'Start with an empty prefix and no pending count; every letter still needs a decision.' : `Letters 0 to ${i - 1} are decided, so this path now continues from letter ${i}.`, message: `Visit index ${i}: prefix "${prefix || '·'}", pending count ${count}.` })

    if (i === n) {
      const abbr = prefix + digitsOf(count)
      results.push(abbr)
      push({ phase: 'record-result', activeLine: 5, index: i, partial: prefix, count, chars: charsAt(i, null),
        highlightResult: results.length - 1, recorded: abbr,
        why: `All ${n} letters are decided, so the pending count ${count} must be flushed before this string is complete.`,
        message: `End of word: flush count ${count || 'none'} and record "${abbr || 'empty'}".` })
      return
    }

    decided[i] = 'abbr'
    push({ phase: 'choose-abbreviate', activeLine: 7, index: i, partial: prefix, count: count + 1, chars: charsAt(i, 'abbr'),
      highlightResult: -1, recorded: null,
      why: `Letter '${word[i]}' can join the run instead of being written, so the run grows from ${count} to ${count + 1}.`,
      message: `Abbreviate '${word[i]}': pending count ${count} becomes ${count + 1}.` })
    backtrack(i + 1, prefix, count + 1)

    const kept = prefix + digitsOf(count) + word[i]
    decided[i] = 'keep'
    push({ phase: 'choose-keep', activeLine: 8, index: i, partial: kept, count: 0, chars: charsAt(i, 'keep'),
      highlightResult: -1, recorded: null,
      why: `Keeping '${word[i]}' ends the run${count > 0 ? ` of ${count}, which is written as digits first` : ' with nothing to write'}, so the letter goes into the prefix.`,
      message: `Keep '${word[i]}': ${count > 0 ? `flush count ${count}, ` : ''}prefix becomes "${kept}".` })
    backtrack(i + 1, kept, 0)
  }

  backtrack(0, '', 0)
  push({ phase: 'done', activeLine: 11, index: n, partial: '', count: 0,
    chars: word.split('').map((ch, idx) => ({ ch, idx, isCurrent: false, state: 'pending' })),
    highlightResult: -1, recorded: null, why: `Every one of the ${results.length} paths reached the end, so the list of abbreviations is complete.`,
    message: `Done: ${results.length} generalized abbreviation${results.length === 1 ? '' : 's'}.` })
  return { input: word, result: [...results], frames }
}

// Pseudocode for the backtracking. Lines are highlighted by frames.
export const code = [
  'FUNCTION generateAbbreviations(word)',
  '  res ← empty list',
  '  FUNCTION backtrack(i, cur, count)',
  '    IF i = length(word) THEN',
  '      ADD cur + flush(count) TO res',
  '      RETURN',
  '    backtrack(i + 1, cur, count + 1)     // abbreviate word[i]',
  '    kept ← cur + flush(count) + word[i]  // keep word[i]',
  '    backtrack(i + 1, kept, 0)',
  '  backtrack(0, empty, 0)',
  '  RETURN res',
]

export const python = `def generate_abbreviations(word):
    res = []
    def backtrack(i, cur, count):
        if i == len(word):
            res.append(cur + (str(count) if count > 0 else ''))
            return
        backtrack(i + 1, cur, count + 1)
        kept = cur + (str(count) if count > 0 else '') + word[i]
        backtrack(i + 1, kept, 0)
    backtrack(0, '', 0)
    return res`

// Pseudocode line -> Python line. The Python keeps the same order of operations.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11 }
