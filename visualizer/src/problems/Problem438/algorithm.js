// Fixed-size sliding window: keep letter counts of the window and compare them with the pattern's counts.
export const phases = [
  { id: 'init', label: 'Start', description: 'Count the pattern letters and prepare an empty window of the same length.' },
  { id: 'expand', label: 'Add letter', description: 'Bring the next text letter into the window on the right.' },
  { id: 'shrink', label: 'Drop letter', description: 'Once the window is longer than the pattern, drop the letter that leaves on the left.' },
  { id: 'compare', label: 'Compare counts', description: 'Check whether the window has exactly the pattern letter counts.' },
  { id: 'match', label: 'Record start', description: 'The window is an anagram, so its start index is recorded.' },
  { id: 'complete', label: 'Complete', description: 'Return every recorded start index.' },
]

// Official constraints (checked against the local statement): 1 <= |s|, |p| <= 3 * 10^4,
// lowercase English letters only.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with string fields "s" and "p".')
  }
  if (!data || typeof data.s !== 'string' || typeof data.p !== 'string') throw new Error('The input needs string fields "s" and "p".')
  for (const [name, value] of [['s', data.s], ['p', data.p]]) {
    if (value.length < 1 || value.length > 30000) throw new Error(`${name} must have 1 to 30000 letters.`)
    if (!/^[a-z]+$/.test(value)) throw new Error(`${name} must use only lowercase English letters.`)
  }
  return { s: data.s, p: data.p }
}

const countsOf = letters => {
  const counts = {}
  for (const letter of letters) counts[letter] = (counts[letter] ?? 0) + 1
  return counts
}

export function buildTrace({ s, p }) {
  const m = p.length
  const frames = []
  const need = countsOf(p)
  const window = {}
  const result = []
  const letters = [...new Set(p)].sort()
  const push = fields => frames.push({
    r: null,
    start: null,
    entering: null,
    leaving: null,
    matches: false,
    needCounts: letters.map(letter => ({ letter, count: need[letter] ?? 0 })),
    windowCounts: letters.map(letter => ({ letter, count: window[letter] ?? 0 })),
    result: [...result],
    ...fields,
  })

  push({ phase: 'init', activeLine: 2,
    why: `We do this window step and repeat it for each text letter until the text ends. The window always has the pattern's length, so only the letters at its two edges change. The pattern "${p}" needs ${JSON.stringify(need)}.`,
    message: `Pattern "${p}" needs ${JSON.stringify(need)}.` })
  if (m > s.length) {
    push({ phase: 'init', activeLine: 3,
      why: `The pattern has ${m} letters and the text has only ${s.length}, so no window fits. The loop stops before it starts.`,
      message: 'The pattern is longer than the text, so no window fits.' })
    push({ phase: 'complete', activeLine: 10,
      why: 'No window can fit, so there are no anagram starts to return.',
      message: 'Done: no anagram starts.' })
    return { input: { s, p }, result: [], frames }
  }

  for (let r = 0; r < s.length; r++) {
    const letter = s[r]
    window[letter] = (window[letter] ?? 0) + 1
    push({ phase: 'expand', activeLine: 7, r, entering: letter,
      why: `The window grows on the right by "${letter}" at index ${r}. Its count in the window goes up to ${window[letter]}.`,
      message: `Add '${letter}' at index ${r} to the window.` })
    if (r >= m) {
      const leaving = s[r - m]
      window[leaving] -= 1
      if (window[leaving] === 0) delete window[leaving]
      push({ phase: 'shrink', activeLine: 8, r, leaving,
        why: `The window is now longer than ${m}, so the left edge letter "${leaving}" at index ${r - m} leaves to keep the length at ${m}.`,
        message: `Window is too long: drop '${leaving}' from index ${r - m}.` })
    }
    if (r >= m - 1) {
      const start = r - m + 1
      const matches = letters.every(l => (window[l] ?? 0) === (need[l] ?? 0)) && Object.keys(window).every(l => need[l] !== undefined)
      if (matches) result.push(start)
      const inWindow = Object.values(window).reduce((sum, count) => sum + count, 0)
      push({ phase: matches ? 'match' : 'compare', activeLine: 9, r, start, matches,
        compare: { left: { label: 'Window length', value: inWindow }, right: { label: 'Pattern length', value: m }, op: inWindow === m ? '=' : '≠', verdict: matches ? 'The letter counts also agree, so this window is an anagram.' : 'The counts still differ at some letter, so this window is not an anagram.' },
        why: matches
          ? `Window [${start}, ${r}] has every letter of "${p}" with the same count, so it is an anagram and its start ${start} is kept.`
          : `Window [${start}, ${r}] has the right length, but at least one letter count differs from "${p}", so it is skipped.`,
        message: matches ? `Window [${start}, ${r}] matches the pattern counts: record ${start}.`
          : `Window [${start}, ${r}] has different letter counts.` })
    }
  }

  push({ phase: 'complete', activeLine: 10,
    why: `The loop stops after the last text letter, since no further window exists. The recorded starts are returned: [${result.join(', ')}].`,
    message: `Done: starts [${result.join(', ')}].` })
  return { input: { s, p }, result: [...result], frames }
}

export const code = [
  'FUNCTION findAnagrams(s, p)',
  '  result ← empty list',
  '  IF length(p) > length(s) THEN RETURN result',
  '  need ← letter counts of p',
  '  window ← empty letter counts',
  '  FOR r ← 0 TO length(s) - 1',
  '    ADD s[r] TO window',
  '    IF r ≥ length(p) THEN REMOVE s[r - length(p)] FROM window',
  '    IF r ≥ length(p) - 1 AND window = need THEN APPEND r - length(p) + 1 TO result',
  '  RETURN result',
]

export const python = `from collections import Counter
def find_anagrams(s, p):
    result = []
    m = len(p)
    if m > len(s):
        return result
    need = Counter(p)
    window = Counter()
    for r, ch in enumerate(s):
        window[ch] += 1
        if r >= m:
            old = s[r - m]
            window[old] -= 1
            if window[old] == 0:
                del window[old]
        if r >= m - 1 and window == need:
            result.append(r - m + 1)
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 16, 10: 18 }
