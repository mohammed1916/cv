// Divide and conquer: a character that appears fewer than k times can never be inside a valid
// substring, so split the string at every such character and solve each piece recursively.

export const phases = [
  { id: 'check', label: 'Length check', description: 'A string shorter than k cannot hold any valid substring.' },
  { id: 'short', label: 'Too short', description: 'Return 0 for this piece.' },
  { id: 'count', label: 'Count characters', description: 'Count how often each character occurs in the current piece.' },
  { id: 'valid', label: 'Whole piece valid', description: 'Every character appears at least k times, so the whole piece counts.' },
  { id: 'split', label: 'Find a rare character', description: 'Pick a character with count below k; no valid substring can contain it.' },
  { id: 'recurse', label: 'Recurse on piece', description: 'Solve one piece between rare characters.' },
  { id: 'merge', label: 'Keep best', description: 'Keep the larger of the best so far and the piece answer.' },
  { id: 'returned', label: 'Return', description: 'This piece is finished; return its best length.' },
  { id: 'done', label: 'Done', description: 'The top-level call returns the longest valid substring length.' },
]

// Official constraints (unverified against local raw statement): 1 <= s.length <= 10^4, lowercase letters,
// 1 <= k <= 10^5. Input format: the string, a comma, then k (the string has no commas).
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  const comma = raw.lastIndexOf(',')
  if (comma < 0) throw new Error('Use the form s,k, for example aaab,3.')
  const s = raw.slice(0, comma).trim()
  const kText = raw.slice(comma + 1).trim()
  if (!/^[a-z]+$/.test(s)) throw new Error('s must be one or more lowercase letters.')
  if (s.length > 10000) throw new Error('s must have at most 10000 characters.')
  if (!/^\d+$/.test(kText)) throw new Error('k must be a positive whole number.')
  const k = Number(kText)
  if (k < 1 || k > 100000) throw new Error('k must be between 1 and 100000.')
  return { s, k }
}

export function buildTrace({ s, k }) {
  const frames = []
  const callStack = []
  let answer = 0
  const emit = (phase, activeLine, depth, text, extra, message, why, compare = null) => frames.push({
    phase, activeLine, depth, text, k,
    counts: extra.counts ?? null, bad: extra.bad ?? null, best: extra.best ?? 0,
    callStack: callStack.map(entry => ({ ...entry })), message, why, compare,
  })

  function solve(piece, depth) {
    callStack.push({ depth, text: piece })
    emit('check', 2, depth, piece, {}, `Piece "${piece}" (length ${piece.length}) against k = ${k}.`,
      `The piece "${piece}" has length ${piece.length}. A valid substring needs every letter at least k = ${k} times, so the length is compared with k first.`,
      { left: { label: 'Length', value: piece.length }, right: { label: 'k', value: k }, op: piece.length < k ? '<' : '≥', verdict: piece.length < k ? 'Too short for any valid substring.' : 'Long enough, so count the letters.' })
    if (piece.length < k) {
      emit('short', 2, depth, piece, {}, `Length ${piece.length} < k = ${k}. This piece returns 0.`,
        `The loop stops here for this piece: length ${piece.length} is below k = ${k}, so no substring can contain k copies of each letter. It returns 0.`)
      callStack.pop()
      return 0
    }

    const counts = new Map()
    for (const ch of piece) counts.set(ch, (counts.get(ch) ?? 0) + 1)
    const countList = [...counts.entries()].map(([ch, n]) => ({ ch, n }))
    emit('count', 3, depth, piece, { counts: countList }, `Counts in "${piece}": ${countList.map(e => `${e.ch}:${e.n}`).join(', ')}.`,
      `Counting the letters of "${piece}" shows how often each one appears. The whole piece is valid only if every letter reaches k = ${k}.`)

    const rare = countList.find(entry => entry.n < k)?.ch ?? null
    if (rare === null) {
      const smallest = Math.min(...countList.map(entry => entry.n))
      emit('valid', 5, depth, piece, { counts: countList }, `Every character appears at least ${k} times. Return length ${piece.length}.`,
        `The smallest count is ${smallest}, which is at least k = ${k}. Every letter qualifies, so the whole piece is valid. The recursion stops here and returns length ${piece.length}.`,
        { left: { label: 'Smallest count', value: smallest }, right: { label: 'k', value: k }, op: '≥', verdict: 'Every letter qualifies, so return the whole length.' })
      callStack.pop()
      return piece.length
    }

    const rareCount = countList.find(entry => entry.n < k).n
    emit('split', 4, depth, piece, { counts: countList, bad: rare },
      `'${rare}' appears fewer than ${k} times, so split "${piece}" at every '${rare}'.`,
      `'${rare}' appears ${rareCount} time(s), fewer than k = ${k}. No valid substring can include it, so it acts as a wall that splits "${piece}" into pieces.`,
      { left: { label: `Count of '${rare}'`, value: rareCount }, right: { label: 'k', value: k }, op: '<', verdict: 'Too rare, so it splits the piece.' })
    const pieces = piece.split(rare)
    let best = 0
    for (const sub of pieces) {
      emit('recurse', 7, depth, piece, { counts: countList, bad: rare, best }, `Recurse on piece "${sub}".`,
        `Piece "${sub}" lies between two '${rare}' walls, so it is solved on its own. Any valid substring inside it is also valid in the full string.`)
      const childAnswer = solve(sub, depth + 1)
      const bestBefore = best
      best = Math.max(best, childAnswer)
      emit('merge', 8, depth, piece, { counts: countList, bad: rare, best },
        `Piece "${sub}" returned ${childAnswer}. Best so far: ${best}.`,
        `Piece "${sub}" returned ${childAnswer}. The longer of the best so far (${bestBefore}) and this answer is kept, so the best is ${best}.`,
        { left: { label: 'Best so far', value: bestBefore }, right: { label: 'Piece answer', value: childAnswer }, op: childAnswer > bestBefore ? '>' : '≤', verdict: childAnswer > bestBefore ? 'The piece is longer, so it becomes the best.' : 'The best stays the same.' })
    }
    emit('returned', 9, depth, piece, { counts: countList, bad: rare, best }, `Return the best of this split: ${best}.`,
      `Every piece of "${piece}" has been solved, so the best length found here is ${best}. The recursion stops here and returns it to the caller.`)
    callStack.pop()
    return best
  }

  answer = solve(s, 0)
  emit('done', 9, 0, s, { best: answer }, `Done. The longest valid substring has length ${answer}.`,
    `The top-level call has returned, so the recursion has stopped. The longest valid substring of "${s}" has length ${answer}.`)
  return { input: { s, k }, result: answer, frames }
}

export const code = [
  'FUNCTION longestSubstring(s, k)',
  '  IF length(s) < k THEN RETURN 0',
  '  counts ← occurrences of each character in s',
  '  bad ← a character whose count is below k, if any',
  '  IF no bad character THEN RETURN length(s)',
  '  best ← 0',
  '  FOR EACH piece OF s SPLIT BY bad',
  '    best ← MAX(best, longestSubstring(piece, k))',
  '  RETURN best',
]

export const python = `def longest_substring(s, k):
    if len(s) < k:
        return 0
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    bad = None
    for ch, n in counts.items():
        if n < k:
            bad = ch
            break
    if bad is None:
        return len(s)
    best = 0
    for piece in s.split(bad):
        best = max(best, longest_substring(piece, k))
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 13, 6: 14, 7: 15, 8: 16, 9: 17 }
