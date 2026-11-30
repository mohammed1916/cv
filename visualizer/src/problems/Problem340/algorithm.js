// Sliding window: grow the window to the right, shrink from the left while the window
// holds more than k distinct characters, and keep the longest valid window seen.

export const phases = [
  { id: 'init', label: 'Start', description: 'Handle k = 0, otherwise create an empty count map with left = 0 and best = 0.' },
  { id: 'expand', label: 'Expand', description: 'Add s[right] to the window and update its count.' },
  { id: 'shrink', label: 'Shrink', description: 'While the window has more than k distinct characters, remove s[left] and move left right.' },
  { id: 'best', label: 'Record best', description: 'The window is valid now, so keep the longer of the current window and the best so far.' },
  { id: 'done', label: 'Complete', description: 'Return the longest valid window length.' },
]

// Input is JSON such as {"s":"eceba","k":2}.
// Official constraints for this problem are not verified against a local raw statement
// (see local-reference manual/340.txt, source verification pending): k >= 0 is assumed.
// VISUAL LIMIT: the step-by-step scene shows at most 60 characters.
export const VISUAL_CHAR_LIMIT = 60

export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Input must be JSON such as {"s":"eceba","k":2}.')
  }
  if (!value || typeof value !== 'object' || typeof value.s !== 'string') throw new Error('s must be a string.')
  if (!Number.isInteger(value.k) || value.k < 0) throw new Error('k must be a non-negative integer.')
  if (value.s.length > VISUAL_CHAR_LIMIT) {
    throw new Error(`Visual limit: the step-by-step view accepts at most ${VISUAL_CHAR_LIMIT} characters.`)
  }
  return { s: value.s, k: value.k }
}

function snapshot(state) {
  const counts = Object.entries(state.counts).map(([ch, count]) => ({ ch, count }))
  return { ...state, counts, distinct: counts.length }
}

export function buildTrace({ s, k }) {
  const frames = []
  const counts = {}
  let left = 0
  let best = 0
  let bestL = 0
  let bestR = -1
  const emit = (fields) => frames.push(snapshot({
    s, k, left, right: fields.right ?? -1, counts: { ...counts }, best, bestL, bestR, ...fields,
    window: fields.right !== undefined && fields.right >= left ? s.slice(left, fields.right + 1) : '',
  }))

  if (k === 0) {
    emit({ phase: 'init', activeLine: 2, why: 'With k = 0 no character can be kept, so the answer is zero and the main loop is skipped.', message: 'k = 0: no character is allowed, so the answer is 0.' })
    emit({ phase: 'done', activeLine: 3, why: 'The loop stops here before it starts, because k = 0 leaves no valid window. The answer is 0.', message: 'Done. Result is 0.' })
    return { input: { s, k }, result: 0, frames }
  }

  emit({ phase: 'init', activeLine: 4, why: 'The window starts empty at the left edge. Then we repeat: extend right, shrink left while too many letters remain, and record the best window.', message: `Start with k = ${k}, an empty count map, left = 0 and best = 0.` })

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    counts[ch] = (counts[ch] || 0) + 1
    emit({ phase: 'expand', activeLine: 8, right, why: `The window grows to include s[${right}] = '${ch}'. Now it has ${Object.keys(counts).length} distinct character(s), compared with the limit k = ${k}.`, compare: { left: { label: 'Distinct characters', value: Object.keys(counts).length }, right: { label: 'Limit k', value: k }, op: Object.keys(counts).length > k ? '>' : '<=', verdict: Object.keys(counts).length > k ? 'Over the limit, so the left edge must move.' : 'Within the limit, so no shrinking is needed.' }, message: `Expand: add s[${right}] = '${ch}'. The window has ${Object.keys(counts).length} distinct character(s).` })

    while (Object.keys(counts).length > k) {
      const drop = s[left]
      emit({ phase: 'shrink', activeLine: 10, right, shrinkChar: drop, why: `The window has ${Object.keys(counts).length} distinct characters, more than k = ${k}. The leftmost character '${drop}' must leave the window.`, compare: { left: { label: 'Distinct characters', value: Object.keys(counts).length }, right: { label: 'Limit k', value: k }, op: '>', verdict: 'Over the limit, so keep shrinking.' }, message: `${Object.keys(counts).length} distinct > k = ${k}. Drop s[${left}] = '${drop}' from the left.` })
      counts[drop] -= 1
      if (counts[drop] === 0) delete counts[drop]
      emit({ phase: 'shrink', activeLine: 13, right, why: `The character '${drop}' has left, so the left edge moves to ${left + 1}. The window is checked again against the limit.`, compare: { left: { label: 'Distinct characters', value: Object.keys(counts).length }, right: { label: 'Limit k', value: k }, op: Object.keys(counts).length > k ? '>' : '<=', verdict: Object.keys(counts).length > k ? 'Still over, so the loop continues.' : 'Within the limit, so the loop stops.' }, message: `Move left to ${left + 1}. Distinct count is now ${Object.keys(counts).length}.`, shrinkChar: drop })
      left += 1
    }

    const width = right - left + 1
    const before = best
    if (width > best) {
      best = width
      bestL = left
      bestR = right
      emit({ phase: 'best', activeLine: 14, right, why: `The window is valid and its length ${width} beats the previous best ${before}, so it is recorded.`, compare: { left: { label: 'Window length', value: width }, right: { label: 'Best before', value: before }, op: '>', verdict: 'Longer, so it becomes the best.' }, message: `New best length ${best}: "${s.slice(bestL, bestR + 1)}" at [${bestL}, ${bestR}].` })
    } else {
      emit({ phase: 'best', activeLine: 14, right, why: `The window length ${width} does not beat the best ${best}, so the best is unchanged.`, compare: { left: { label: 'Window length', value: width }, right: { label: 'Best so far', value: best }, op: '<=', verdict: 'Not longer, so the best stays.' }, message: `Window length ${width} does not beat best ${best}.` })
    }
  }

  emit({ phase: 'done', activeLine: 15, right: s.length - 1, why: `The loop stops here because the right edge has reached the last character. The longest valid window has length ${best}.`, message: best > 0 ? `Done. Longest length is ${best}: "${s.slice(bestL, bestR + 1)}".` : 'Done. Result is 0.' })
  return { input: { s, k }, result: best, frames }
}

// One pseudocode line per Python line, so line numbers in frames match both views.
export const code = [
  'FUNCTION longestSubstring(s, k)',
  '  IF k = 0 THEN',
  '    RETURN 0',
  '  counts ← empty map',
  '  left ← 0',
  '  best ← 0',
  '  FOR right FROM 0 TO length(s) − 1',
  '    add s[right] to counts',
  '    WHILE number of keys in counts > k',
  '      decrease counts[s[left]]',
  '      IF counts[s[left]] = 0 THEN',
  '        REMOVE the key s[left]',
  '      left ← left + 1',
  '    best ← max(best, right − left + 1)',
  '  RETURN best',
]

export const python = `def length_of_longest_substring_k_distinct(s, k):
    if k == 0:
        return 0
    counts = {}
    left = 0
    best = 0
    for right in range(len(s)):
        counts[s[right]] = counts.get(s[right], 0) + 1
        while len(counts) > k:
            counts[s[left]] -= 1
            if counts[s[left]] == 0:
                del counts[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`

// The pseudocode and Python are aligned line for line, so each highlight maps directly.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, 11: 11, 12: 12, 13: 13, 14: 14, 15: 15 }
