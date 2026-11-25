// Slide a ten-letter window over the sequence. A window seen before is a repeat; each repeat is
// reported once, in the order it first repeats. The trace shows the window, the seen set and the repeats.

export const WINDOW = 10

export const phases = [
  { id: 'init', label: 'Start', description: 'Create two empty sets: one for windows seen, one for repeated windows.' },
  { id: 'window', label: 'Take window', description: 'Read the ten letters starting at position i (overlapping windows are allowed).' },
  { id: 'repeat', label: 'Repeat found', description: 'The window is already in seen, so record it in repeated (a set keeps one copy).' },
  { id: 'remember', label: 'Remember window', description: 'Add the window to seen so a later match can find it.' },
  { id: 'done', label: 'Complete', description: 'Return the repeated windows as a list.' },
]

// Input is the sequence as plain text of A, C, G and T (quotes are allowed).
// Official constraints (unverified here): length is between 1 and 100000, and each letter is A, C, G or T.
export function parseInput(text) {
  const digits = String(text ?? '').trim().replace(/^"(.*)"$/, '$1')
  if (digits.length === 0) throw new Error('The sequence must not be empty.')
  if (digits.length > 100000) throw new Error('The sequence may have at most 100000 letters.')
  if (!/^[ACGT]+$/.test(digits)) throw new Error('Use only the letters A, C, G and T.')
  return digits
}

export function buildTrace(s) {
  const frames = []
  const seen = new Set()
  const repeated = new Set()
  const windowCount = Math.max(0, s.length - WINDOW + 1)

  const snapshot = fields => frames.push({
    i: -1, window: null, repeatFound: false,
    ...fields,
    seen: [...seen],
    repeated: [...repeated],
  })

  snapshot({ phase: 'init', activeLine: 2, message: windowCount === 0
    ? `The sequence has ${s.length} letters, fewer than ${WINDOW}: there are no windows.`
    : `Slide a ${WINDOW}-letter window across ${s.length} letters: ${windowCount} windows.` })

  for (let i = 0; i < windowCount; i++) {
    const window = s.slice(i, i + WINDOW)
    snapshot({ phase: 'window', i, window, activeLine: 4, message: `Window ${i}: "${window}".` })
    if (seen.has(window)) {
      const already = repeated.has(window)
      repeated.add(window)
      snapshot({ phase: 'repeat', i, window, repeatFound: true, activeLine: 6,
        message: already
          ? `"${window}" was already reported; the set keeps one copy.`
          : `"${window}" was seen before: report it once.` })
    }
    seen.add(window)
    snapshot({ phase: 'remember', i, window, activeLine: 7, message: `Remember "${window}" in seen.` })
  }

  snapshot({ phase: 'done', i: windowCount, window: null, activeLine: 8,
    message: `Done. ${repeated.size} repeated sequence${repeated.size === 1 ? '' : 's'}.` })
  return { input: s, result: [...repeated], frames }
}

export const code = [
  'FUNCTION findRepeatedDnaSequences(s)',
  '  seen, repeated ← empty sets',
  '  FOR i FROM 0 TO length(s) - 10 DO',
  '    window ← s[i .. i+9]',
  '    IF window IN seen THEN',
  '      ADD window TO repeated',
  '    ADD window TO seen',
  '  RETURN list(repeated)',
]

export const python = `def find_repeated_dna_sequences(s):
    seen, repeated = set(), set()
    for i in range(len(s) - 9):
        window = s[i:i + 10]
        if window in seen:
            repeated.add(window)
        seen.add(window)
    return list(repeated)`

// Pseudocode line -> Python line. The two sets and the window loop match one-to-one.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
