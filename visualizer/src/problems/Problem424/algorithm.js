// Sliding window: grow the window on the right, and shrink it from the left
// whenever keeping every non-majority letter would need more than k replacements.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty window, no counts, and a best length of 0.' },
  { id: 'expand', label: 'Expand right', description: 'Add the letter at the right edge to the window and update its count.' },
  { id: 'shrink', label: 'Shrink left', description: 'The window needs more than k replacements, so drop the letter at the left edge.' },
  { id: 'update', label: 'Record best', description: 'The window is valid now, so its length may be the best answer.' },
  { id: 'done', label: 'Complete', description: 'Return the longest valid window length found.' },
]

// Official constraints (verified locally): 1 <= s.length <= 10^5, s is uppercase A-Z, 0 <= k <= s.length.
// Visual limit (not a solver limit): the animation keeps at most 40 letters so frames stay readable.
const VISUAL_MAX_LENGTH = 40

// Input format: "<letters>,<k>", for example "ABAB,1".
export function parseInput(text) {
  const match = String(text ?? '').trim().match(/^([A-Za-z]+)\s*,\s*(\d+)$/)
  if (!match) throw new Error('Enter letters, a comma, and k, for example "AABACC,2".')
  const s = match[1].toUpperCase()
  const k = Number(match[2])
  if (s.length > VISUAL_MAX_LENGTH) throw new Error(`The visual keeps at most ${VISUAL_MAX_LENGTH} letters.`)
  if (k > s.length) throw new Error('k must be at most the length of s.')
  return { s, k }
}

export function buildTrace({ s, k }) {
  const frames = []
  const counts = {}
  let left = 0
  let maxCount = 0
  let best = 0

  const push = fields => frames.push({
    l: left,
    r: fields.r ?? -1,
    counts: { ...counts },
    maxCount,
    res: best,
    window: fields.r === undefined || fields.r < left ? '' : s.slice(left, fields.r + 1),
    ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `The idea: slide one window across the string and repeat. Add the letter on the right, shrink from the left only while the window needs more than k changes, then record its size. Here the window is empty and no changes are used, so the best is 0.`, compare: null, message: `Start with k=${k}, empty counts, best=0.` })

  for (let right = 0; right < s.length; right++) {
    counts[s[right]] = (counts[s[right]] || 0) + 1
    maxCount = Math.max(maxCount, counts[s[right]])
    push({ phase: 'expand', r: right, activeChar: s[right], activeLine: 5,
      why: `The window grows to the right: '${s[right]}' joins it, so '${s[right]}' now appears ${counts[s[right]]} time(s) in the window. The window is not checked yet.`,
      compare: null,
      message: `r=${right}: '${s[right]}' now appears ${counts[s[right]]} time(s); maxCount=${maxCount}.` })

    while (right - left + 1 - maxCount > k) {
      counts[s[left]] -= 1
      push({ phase: 'shrink', r: right, activeChar: s[left], activeLine: 7,
        why: `The window is too big: keeping the most common letter (${maxCount}) and changing the rest needs ${right - left + 1 - maxCount} changes, more than k=${k}. Drop '${s[left]}' from the left to shrink the window and check again.`,
        compare: { left: { label: 'Changes needed', value: right - left + 1 - maxCount }, right: { label: 'k', value: k }, op: '>', verdict: 'Too many, so the left edge moves right.' },
        message: `Size ${right - left + 1} - maxCount ${maxCount} = ${right - left + 1 - maxCount} > k=${k}: drop '${s[left]}' from the left.` })
      left += 1
    }

    best = Math.max(best, right - left + 1)
    push({ phase: 'update', r: right, activeChar: s[right], activeLine: 9,
      why: `The shrink loop stops here because the WHILE test is now false: the window needs ${right - left + 1 - maxCount} change(s), which is at most k=${k}. This window is valid, so its size ${right - left + 1} is compared with the best.`,
      compare: { left: { label: 'Window size', value: right - left + 1 }, right: { label: 'Best before', value: best }, op: '<=', verdict: 'Keep the larger of the two as the best.' },
      message: `Valid window [${left}, ${right}] "${s.slice(left, right + 1)}" has size ${right - left + 1}; best=${best}.` })
  }

  push({ phase: 'done', r: s.length - 1, activeLine: 10, why: `The loop stops here because every letter from index 0 to ${s.length - 1} has been scanned. The longest valid window had length ${best}.`, compare: null, message: `Done. Longest valid window: ${best}.` })
  return { input: { s, k }, result: best, frames }
}

export const code = [
  'FUNCTION characterReplacement(s, k)',
  '  counts ← empty map; left ← 0; maxCount ← 0; best ← 0',
  '  FOR right FROM 0 TO length(s) - 1',
  '    counts[s[right]] ← counts[s[right]] + 1',
  '    maxCount ← max(maxCount, counts[s[right]])',
  '    WHILE (right - left + 1) - maxCount > k',
  '      counts[s[left]] ← counts[s[left]] - 1',
  '      left ← left + 1',
  '    best ← max(best, right - left + 1)',
  '  RETURN best',
]

export const python = `def character_replacement(s, k):
    counts = {}
    left = 0
    max_count = 0
    best = 0
    for right in range(len(s)):
        counts[s[right]] = counts.get(s[right], 0) + 1
        max_count = max(max_count, counts[s[right]])
        while (right - left + 1) - max_count > k:
            counts[s[left]] -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 6, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13 }
