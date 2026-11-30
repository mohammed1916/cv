// Sliding window: grow the window to the right until it covers t, then shrink from the left
// while it still covers t, recording the shortest covering window seen.
export const phases = [
  { id: 'init', label: 'Start', description: 'Count the characters that t requires. Start with an empty window.' },
  { id: 'expand', label: 'Expand right', description: 'Add s[right] to the window. Count it only when its count reaches the requirement.' },
  { id: 'best', label: 'Compare window', description: 'The window covers every requirement, so compare its length with the best window so far.' },
  { id: 'shrink', label: 'Shrink left', description: 'Remove s[left]. If that drops a required count below its need, the window no longer covers t.' },
  { id: 'done', label: 'Complete', description: 'Return the shortest covering window, or the empty string when no window covers t.' },
]

// Official constraints: 1 <= length <= 100000 and letters are English letters only.
// Empty strings are accepted as an edge case and return "". The scene shows at most 40 characters.
export const MAX_VISUAL_LENGTH = 40

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter JSON such as {"s":"ADOBECODEBANC","t":"ABC"}.')
  }
  if (!data || typeof data.s !== 'string' || typeof data.t !== 'string') throw new Error('Provide string fields s and t.')
  if (!/^[A-Za-z]*$/.test(data.s) || !/^[A-Za-z]*$/.test(data.t)) throw new Error('s and t may contain only English letters.')
  if (data.s.length > 100000 || data.t.length > 100000) throw new Error('The problem allows at most 100000 characters per string.')
  if (data.s.length > MAX_VISUAL_LENGTH || data.t.length > MAX_VISUAL_LENGTH) {
    throw new Error(`Visual limit: this scene shows at most ${MAX_VISUAL_LENGTH} characters per string.`)
  }
  return { s: data.s, t: data.t }
}

export function buildTrace({ s, t }) {
  const frames = []
  const need = {}
  for (const ch of t) need[ch] = (need[ch] || 0) + 1
  const required = Object.keys(need).length
  const have = {}
  let formed = 0
  let left = 0
  let best = null
  const push = fields => frames.push({
    right: -1, ...fields, left, formed, required,
    need: { ...need }, have: { ...have }, best: best ? { ...best } : null,
  })

  if (!s || !t) {
    push({ phase: 'done', activeLine: 2, why: 'An empty input cannot contain a covering window, so the answer is empty.', message: 'An empty string cannot give a window, so return "".' })
    return { input: { s, t }, result: '', frames }
  }

  push({ phase: 'init', activeLine: 4, why: 'Counting what t requires gives the target that every window must meet.', message: `t needs ${required} distinct character${required === 1 ? '' : 's'}. Start with an empty window.` })

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    have[ch] = (have[ch] || 0) + 1
    if (need[ch] && have[ch] === need[ch]) formed += 1
    push({ phase: 'expand', activeLine: 6, right, why: `Adding '${ch}' brings its count to ${have[ch]}${need[ch] ? ` against a need of ${need[ch]}` : ', which t does not need'}.`, compare: { left: { label: 'Requirements met', value: formed }, right: { label: 'Required', value: required }, op: formed === required ? '=' : '<', verdict: formed === required ? 'Every requirement is met.' : 'Some requirement is still missing.' }, message: `Add '${ch}' at index ${right}. Requirements met: ${formed} of ${required}.` })

    while (left <= right && formed === required) {
      const length = right - left + 1
      if (!best || length < best.length) {
        best = { start: left, end: right, length, value: s.slice(left, right + 1) }
        push({ phase: 'best', activeLine: 8, right,
          why: best.length === length && best.start === left ? `The window [${left}, ${right}] is the first covering window found, so it becomes the best answer.` : `The window [${left}, ${right}] covers t with length ${length}, shorter than any earlier covering window, so it replaces the best.`,
          message: `Window [${left}, ${right}] covers t. The shortest so far is now "${best.value}".` })
      } else {
        push({ phase: 'best', activeLine: 8, right,
          why: `The window [${left}, ${right}] covers t, but it is not shorter than the best window, so the best window stays.`,
          compare: { left: { label: 'Window length', value: length }, right: { label: 'Best length', value: best.length }, op: '>=', verdict: 'The current best window stays.' },
          message: `Window [${left}, ${right}] covers t but is not shorter than "${best.value}".` })
      }
      const drop = s[left]
      have[drop] -= 1
      if (need[drop] && have[drop] < need[drop]) formed -= 1
      left += 1
      push({ phase: 'shrink', activeLine: 9, right, why: `Removing '${drop}' from the left ${formed === required ? 'keeps every requirement met, so the loop continues shrinking' : 'drops a requirement, so the window no longer covers t and the loop stops'}.`, compare: { left: { label: 'Requirements met', value: formed }, right: { label: 'Required', value: required }, op: formed === required ? '=' : '<', verdict: formed === required ? 'The window still covers t.' : 'The window no longer covers t.' }, message: `Remove '${drop}' from the left. Requirements met: ${formed} of ${required}.` })
    }
  }

  const result = best ? best.value : ''
  push({ phase: 'done', activeLine: 10, right: s.length - 1, why: 'The answer is the shortest covering window found, or empty when none exists.',
    message: best ? `Return "${result}".` : 'No window covers t, so return "".' })
  return { input: { s, t }, result, frames }
}

export const code = [
  'FUNCTION minWindow(s, t)',
  '  IF s is empty OR t is empty THEN RETURN ""',
  '  need ← counts of t; required ← number of distinct characters in t',
  '  have ← empty counts; formed ← 0; left ← 0; best ← none',
  '  FOR right FROM 0 TO length(s) − 1',
  '    add s[right] to have; IF have[s[right]] = need[s[right]] THEN formed ← formed + 1',
  '    WHILE left ≤ right AND formed = required',
  '      IF best is none OR window s[left..right] is shorter THEN best ← that window',
  '      remove s[left] from have; IF have[s[left]] < need[s[left]] THEN formed ← formed − 1; left ← left + 1',
  '  RETURN best, or "" if none',
]

export const python = `def min_window(s, t):
    if not s or not t:
        return ""
    need = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    required = len(need)
    have = {}
    formed = 0
    left = 0
    best = None
    for right, ch in enumerate(s):
        have[ch] = have.get(ch, 0) + 1
        if need.get(ch) == have[ch]:
            formed += 1
        while left <= right and formed == required:
            if best is None or right - left + 1 < len(best):
                best = s[left:right + 1]
            drop = s[left]
            have[drop] -= 1
            if drop in need and have[drop] < need[drop]:
                formed -= 1
            left += 1
    return best if best is not None else ""`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 12, 6: 13, 7: 16, 8: 17, 9: 20, 10: 24 }
