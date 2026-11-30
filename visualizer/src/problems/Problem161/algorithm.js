// Exactly one edit (insert, delete or replace) turns the shorter string into the longer one,
// or turns one equal-length string into the other. Scan to the first difference, then compare the tails.
// Visual limit (not an official bound): lowercase letters only, up to 30 characters each.

export const phases = [
  { id: 'start', label: 'Start', description: 'Read both strings and compare their lengths.' },
  { id: 'length', label: 'Length check', description: 'Lengths differ by more than one, so no single edit can match them. Otherwise, make s the shorter (or equal-length) string.' },
  { id: 'scan', label: 'Scan prefix', description: 'Advance while both strings agree at this index.' },
  { id: 'mismatch', label: 'First difference', description: 'The first mismatch is where the one edit must happen.' },
  { id: 'tail', label: 'Compare tails', description: 'After the one edit, the remaining characters must match exactly.' },
  { id: 'done', label: 'Complete', description: 'Return whether exactly one edit turns one string into the other.' },
]

export const code = [
  'FUNCTION oneEditApart(s, t)',
  '    IF |len(s) − len(t)| > 1 THEN RETURN false',
  '    IF len(s) > len(t) THEN swap s and t',
  '    i ← 0',
  '    WHILE i < len(s) AND s[i] = t[i]',
  '        i ← i + 1',
  '    IF i = len(s) THEN RETURN len(t) = len(s) + 1',
  '    IF len(s) = len(t) THEN RETURN s[i+1..] = t[i+1..]',
  '    RETURN s[i..] = t[i+1..]',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def one_edit_apart(s, t):
    if abs(len(s) - len(t)) > 1:
        return False
    if len(s) > len(t):
        s, t = t, s
    i = 0
    while i < len(s) and s[i] == t[i]:
        i += 1
    if i == len(s):
        return len(t) == len(s) + 1
    if len(s) == len(t):
        return s[i + 1:] == t[i + 1:]
    return s[i:] == t[i + 1:]`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 10, 8: 12, 9: 13 }

export function parseInput(text) {
  let input
  try {
    input = JSON.parse(text)
  } catch (error) {
    throw new Error(`Input must be JSON such as {"s": "cart", "t": "cat"}: ${error.message}`)
  }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"s": "cart", "t": "cat"}.')
  const { s, t } = input
  if (typeof s !== 'string' || typeof t !== 'string' || s.length > 30 || t.length > 30) throw new Error('s and t are strings of at most 30 characters.')
  if (!/^[a-z]*$/.test(s) || !/^[a-z]*$/.test(t)) throw new Error('Use lowercase letters only.')
  return { s, t }
}

export function buildTrace({ s: originalS, t: originalT }) {
  let s = originalS
  let t = originalT
  const frames = []
  // Frames hold copies of the strings as they stand at that moment.
  const snap = extra => ({ s, t, i: null, swapped: false, mismatch: null, compare: null, ...extra })

  frames.push({ phase: 'start', activeLine: 1, why: 'Compare the lengths first, since one edit changes a length by at most one.', message: `s has length ${s.length} and t has length ${t.length}.`, ...snap() })
  if (Math.abs(s.length - t.length) > 1) {
    frames.push({ phase: 'length', activeLine: 2, why: 'If the lengths differ by more than one, no single insert, delete or replace can fix that.', compare: { left: { label: 'Length gap', value: Math.abs(s.length - t.length) }, right: { label: 'Allowed gap', value: 1 }, op: '>', verdict: 'The gap is too wide for one edit.' }, message: `The lengths differ by ${Math.abs(s.length - t.length)}, which one edit cannot bridge.`, ...snap() })
    frames.push({ phase: 'done', activeLine: 2, why: 'The length check already answers the question, so the function returns false.', message: 'Answer: false.', ...snap({ result: false }) })
    return { input: { s: originalS, t: originalT }, result: false, frames }
  }
  frames.push({ phase: 'length', activeLine: 2, why: 'Lengths within one of each other might be bridged by a single edit, so scanning is needed.', compare: { left: { label: 'Length gap', value: Math.abs(s.length - t.length) }, right: { label: 'Allowed gap', value: 1 }, op: '<=', verdict: 'The gap is small enough for one edit.' }, message: `The lengths differ by ${Math.abs(s.length - t.length)}, so a single edit may work.`, ...snap() })
  let swapped = false
  if (s.length > t.length) {
    ;[s, t] = [t, s]
    swapped = true
    frames.push({ phase: 'length', activeLine: 3, why: 'Swapping keeps the shorter string as s, so the edit logic only needs one direction.', message: `Swap so s is the shorter string: s = "${s}", t = "${t}".`, ...snap({ swapped }) })
  }
  let i = 0
  frames.push({ phase: 'scan', activeLine: 4, why: 'Scan from the front, because the first difference shows where the one edit must go.', message: 'Start scanning at index 0.', ...snap({ swapped, i }) })
  while (i < s.length && s[i] === t[i]) {
    i++
    frames.push({ phase: 'scan', activeLine: 6, why: `s[${i - 1}] and t[${i - 1}] are both "${s[i - 1]}", so no edit is needed at this index and the scan moves forward.`, compare: { left: { label: `s[${i - 1}]`, value: s[i - 1] }, right: { label: `t[${i - 1}]`, value: t[i - 1] }, op: '=', verdict: 'Equal, so keep scanning.' }, message: `Index ${i - 1} matches ("${s[i - 1]}"), so keep scanning.`, ...snap({ swapped, i }) })
  }
  if (i === s.length) {
    const result = t.length === s.length + 1
    frames.push({ phase: 'tail', activeLine: 7, why: 'The loop stops at the end of s: every character of s matched, so the only possible edit left is one extra character at the end of t.', compare: { left: { label: '|t|', value: t.length }, right: { label: '|s| + 1', value: s.length + 1 }, op: result ? '=' : '≠', verdict: result ? 'Exactly one extra character.' : 'The length gap is not one.' }, message: `s is a prefix of t. One extra character in t is needed: ${result ? 'it has exactly one.' : 'the length gap is not exactly one.'}`, ...snap({ swapped, i }) })
    frames.push({ phase: 'done', activeLine: 7, why: 'The prefix check decides the answer, so the function returns it.', message: `Answer: ${result}.`, ...snap({ swapped, i, result }) })
    return { input: { s: originalS, t: originalT }, result, frames }
  }
  frames.push({ phase: 'mismatch', activeLine: 5, why: `The loop stops here because s[${i}] and t[${i}] differ, so the one allowed edit must fix index ${i}.`, compare: { left: { label: `s[${i}]`, value: s[i] }, right: { label: `t[${i}]`, value: t[i] }, op: '≠', verdict: 'Different, so the one edit goes here.' }, message: `Index ${i} differs: "${s[i]}" against "${t[i]}". The one edit must happen here.`, ...snap({ swapped, i, mismatch: i }) })
  let result
  let activeLine
  let message
  if (s.length === t.length) {
    result = s.slice(i + 1) === t.slice(i + 1)
    activeLine = 8
    message = `Replace at index ${i}. The tails "${s.slice(i + 1)}" and "${t.slice(i + 1)}" ${result ? 'match.' : 'do not match.'}`
  } else {
    result = s.slice(i) === t.slice(i + 1)
    activeLine = 9
    message = `Insert into t at index ${i}. Then "${s.slice(i)}" must equal "${t.slice(i + 1)}": ${result ? 'it does.' : 'it does not.'}`
  }
  frames.push({ phase: 'tail', activeLine, message, why: 'Compare what remains after that index to see whether one edit makes the strings equal.', compare: activeLine === 8 ? { left: { label: 's tail', value: s.slice(i + 1) }, right: { label: 't tail', value: t.slice(i + 1) }, op: result ? '=' : '≠', verdict: result ? 'The tails match.' : 'The tails differ.' } : { left: { label: 's from i', value: s.slice(i) }, right: { label: 't after i', value: t.slice(i + 1) }, op: result ? '=' : '≠', verdict: result ? 'It matches.' : 'It does not match.' }, ...snap({ swapped, i, mismatch: i, result }) })
  frames.push({ phase: 'done', activeLine, why: 'The remaining tails decide the answer, so the function returns it.', message: `Answer: ${result}.`, ...snap({ swapped, i, mismatch: i, result }) })
  return { input: { s: originalS, t: originalT }, result, frames }
}
