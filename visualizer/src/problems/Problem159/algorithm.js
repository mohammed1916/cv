// Sliding window: the window [left, right] always holds at most two distinct letters.
// Visual limits (not official bounds): lowercase letters only, up to 400 characters (raised from 200 so the existing preset of 398 letters parses; a visual limit, not a verified official bound).

export const phases = [
  { id: 'start', label: 'Input', description: 'Read the string with an empty window and a best length of zero.' },
  { id: 'expand', label: 'Extend right', description: 'Add the character at the right edge to the window counts.' },
  { id: 'shrink', label: 'Shrink left', description: 'While more than two distinct characters remain, drop the leftmost character.' },
  { id: 'record', label: 'Record best', description: 'The window is valid now, so keep it if it is the longest seen.' },
  { id: 'done', label: 'Return', description: 'Return the longest valid length found.' },
]

export const code = [
  'FUNCTION longestTwoDistinct(s)',
  '    counts ← empty map; left ← 0; best ← 0',
  '    FOR right ← 0 TO length(s) − 1, ch ← s[right]',
  '        counts[ch] ← counts[ch] + 1',
  '        WHILE number of distinct keys in counts > 2',
  '            remove one s[left] from counts; left ← left + 1',
  '        best ← max(best, right − left + 1)',
  '    RETURN best',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def longestTwoDistinct(s):
    counts, left, best = {}, 0, 0
    for right, ch in enumerate(s):
        counts[ch] = counts.get(ch, 0) + 1
        while len(counts) > 2:
            out = s[left]
            counts[out] -= 1
            if counts[out] == 0:
                del counts[out]
            left += 1
        best = max(best, right - left + 1)
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 11, 8: 12 }

export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (!/^[a-z]{0,400}$/.test(s)) throw new Error('Enter up to 400 lowercase letters.')
  return s
}

export function buildTrace(s) {
  const counts = new Map()
  const frames = []
  let left = 0
  let best = 0
  let bestStart = 0
  let bestEnd = -1
  // Each frame copies the counts and window it shows, so seeking never leaks later state.
  const snap = (right, extra = {}) => ({
    right,
    left,
    window: s.slice(left, right + 1),
    counts: Object.fromEntries([...counts].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))),
    distinct: counts.size,
    best,
    bestStart,
    bestEnd,
    ch: null,
    out: null,
    ...extra,
  })
  frames.push({ phase: 'start', activeLine: 2, why: 'An empty window and a best of zero are the starting point before any character is read.', compare: null, message: `Read "${s}" with an empty window.`, ...snap(-1) })
  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts.set(ch, (counts.get(ch) || 0) + 1)
    frames.push({ phase: 'expand', activeLine: 4, why: 'The window grows to the right, so the new character joins the counts.', compare: null, message: `Add "${ch}" at index ${right}. Distinct characters: ${counts.size}.`, ...snap(right, { ch }) })
    while (counts.size > 2) {
      const out = s[left]
      counts.set(out, counts.get(out) - 1)
      if (counts.get(out) === 0) counts.delete(out)
      left++
      frames.push({ phase: 'shrink', activeLine: 6, why: 'A window may hold at most two distinct characters, so the left edge moves until it does.',
        compare: { left: { label: 'Distinct characters', value: counts.size }, right: { label: 'Allowed', value: 2 }, op: counts.size > 2 ? '>' : '<=', verdict: counts.size > 2 ? 'Still too many, so keep shrinking.' : 'Within the limit, so the window is valid.' }, message: `Remove "${out}" from the left. Distinct characters now ${counts.size}.`, ...snap(right, { ch, out }) })
    }
    const length = right - left + 1
    const prevBest = best
    if (length > best) {
      best = length
      bestStart = left
      bestEnd = right
    }
    frames.push({ phase: 'record', activeLine: 7, why: 'A valid window is a candidate, and it only replaces the best if it is longer.',
      compare: { left: { label: 'Window length', value: length }, right: { label: 'Best before', value: prevBest }, op: length > prevBest ? '>' : '<=', verdict: length > prevBest ? 'Longer, so it becomes the best.' : 'Not longer, so the best stays.' }, message: `Window length ${length}. Best is ${best}.`, ...snap(right, { ch }) })
  }
  frames.push({ phase: 'done', activeLine: 8, why: 'Every character has been scanned, so the longest valid window is the answer.', compare: null, message: `Return ${best}.`, ...snap(s.length - 1) })
  return { input: s, result: best, window: s.slice(bestStart, bestStart + best), frames }
}
