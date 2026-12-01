export const phases = [
  { id: 'init', label: 'Start', description: 'Point at the first character of s (index 0). Nothing has matched yet.' },
  { id: 'loop', label: 'Read t', description: 'Read the next character of t from left to right.' },
  { id: 'found', label: 'All matched', description: 'Every character of s has been matched in order, so s is a subsequence.' },
  { id: 'match', label: 'Match', description: 'The character of t equals the pointed character of s, so advance the pointer in s.' },
  { id: 'skip', label: 'Skip', description: 'The character does not match; keep the pointer and move on in t.' },
  { id: 'done', label: 'Result', description: 'True exactly when the pointer reached the end of s.' },
]

// Official constraints (checked against the local cache, not copied here):
// 0 <= s.length <= 100, 0 <= t.length <= 10^4, and both strings use lowercase letters.
export const MAX_S = 100
export const MAX_T = 10000

export function parseInput(text) {
  // Two lines: s, then t. Escaped newlines typed into the box are accepted too.
  const raw = String(text ?? '').replace(/\\n/g, '\n')
  const cut = raw.indexOf('\n')
  if (cut < 0) throw new Error('Enter s on the first line and t on the second line.')
  const s = raw.slice(0, cut)
  const t = raw.slice(cut + 1)
  if (s.length > MAX_S) throw new Error(`s may have at most ${MAX_S} characters.`)
  if (t.length > MAX_T) throw new Error(`t may have at most ${MAX_T} characters.`)
  if (!/^[a-z]*$/.test(s) || !/^[a-z]*$/.test(t)) throw new Error('s and t must use only lowercase letters a to z.')
  return { s, t }
}

export function buildTrace({ s, t }) {
  const frames = []
  let i = 0
  const push = fields => frames.push({ j: -1, ch: null, matched: null, result: null, compare: null, why: '', ...fields, i, need: s.length })

  push({
    phase: 'init', activeLine: 2,
    why: `We need s to appear in t in the same order, with other letters allowed between. The pointer starts at s[0] and nothing is matched yet: 0 of ${s.length}.`,
    message: s.length === 0 ? 'Empty s matches anywhere.' : `Look for "${s}" in "${t}"; pointer at s[0].`,
  })
  for (let j = 0; j < t.length; j++) {
    const ch = t[j]
    push({
      phase: 'loop', activeLine: 3, j, ch,
      why: `Read t[${j}] = '${ch}'. Each character of t is looked at once, from left to right, and only the pointer in s decides whether it is used.`,
      message: `Read t[${j}] = '${ch}'.`,
    })
    if (i === s.length) {
      push({
        phase: 'found', activeLine: 4, j, ch, result: true,
        why: `The loop stops here early because all ${s.length} characters of s are matched in order. The rest of t cannot undo that, so the answer is true.`,
        compare: { left: { label: 'Matched', value: i }, right: { label: 'Length of s', value: s.length }, op: '=', verdict: 'Every character of s was found, so return true.' },
        message: `All ${s.length} characters of s are matched. Return true.`,
      })
      return { input: { s, t }, result: true, frames }
    }
    if (ch === s[i]) {
      i++
      push({
        phase: 'match', activeLine: 5, j, ch, matched: true,
        why: `'${ch}' is the character the pointer waits for, s[${i - 1}]. It is used up, so the pointer moves on to s[${i}].`,
        compare: { left: { label: 't[j]', value: ch }, right: { label: 's[i]', value: s[i - 1] }, op: '=', verdict: 'Equal, so advance the pointer.' },
        message: `'${ch}' = s[${i - 1}]: advance the pointer to ${i}.`,
      })
    } else {
      push({
        phase: 'skip', activeLine: 5, j, ch, matched: false,
        why: `'${ch}' is not s[${i}] = '${s[i]}', the character still needed. This letter of t is skipped and the pointer must wait for the same letter.`,
        compare: { left: { label: 't[j]', value: ch }, right: { label: 's[i]', value: s[i] }, op: '≠', verdict: 'Different, so keep the pointer where it is.' },
        message: `'${ch}' does not match s[${i}] = '${s[i]}': pointer stays at ${i}.`,
      })
    }
  }

  const ok = i === s.length
  push({
    phase: 'done', activeLine: 6, result: ok,
    why: `The loop stops here because t has no characters left. The pointer is at ${i} of ${s.length}, so ${ok ? 'every character of s was matched' : 'some character of s was never matched'}.`,
    compare: { left: { label: 'Matched', value: i }, right: { label: 'Length of s', value: s.length }, op: ok ? '=' : '≠', verdict: ok ? 'Return true.' : 'Return false.' },
    message: ok ? 'The pointer reached the end of s. Return true.' : `Pointer is at ${i} of ${s.length}. Return false.`,
  })
  return { input: { s, t }, result: ok, frames }
}

export const code = [
  'FUNCTION isSubsequence(s, t)',
  '  i ← 0',
  '  FOR EACH ch IN t',
  '    IF i = length(s) THEN RETURN true',
  '    IF ch = s[i] THEN i ← i + 1',
  '  RETURN i = length(s)',
]

export const python = `def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i == len(s):
            return True
        if ch == s[i]:
            i += 1
    return i == len(s)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8 }
