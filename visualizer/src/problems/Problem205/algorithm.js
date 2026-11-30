// Two-way mapping check: each character of s must map to one character of t, and each character of t
// must map back to exactly one character of s. Any conflict in either direction makes the answer false.
// Official constraints (checked against the local statement archive): 1 <= length <= 5 * 10^4, equal lengths,
// and ASCII characters only.
// Visual limit (not a solver limit): this page traces strings of up to VISUAL_LENGTH_LIMIT characters.
export const VISUAL_LENGTH_LIMIT = 60

export const phases = [
  { id: 'init', label: 'Start', description: 'Compare s and t position by position.' },
  { id: 'length', label: 'Length check', description: 'Different lengths can never be isomorphic.' },
  { id: 'setup', label: 'Empty maps', description: 'Create one map from s to t and one map from t to s.' },
  { id: 'pair', label: 'Read pair', description: 'Read the characters at the same position in s and t.' },
  { id: 'check', label: 'Check forward', description: 'If the s character is already mapped, its target must match this t character.' },
  { id: 'bind', label: 'Bind', description: 'Record a new mapping in one direction.' },
  { id: 'reverse', label: 'Check backward', description: 'If the t character is already mapped, its source must match this s character.' },
  { id: 'conflict', label: 'Conflict', description: 'A mapping disagrees with an earlier pair, so the strings are not isomorphic.' },
  { id: 'done', label: 'Complete', description: 'Every pair is consistent in both directions.' },
]

// Input: line 1 is s, line 2 is t. Characters are taken exactly as typed (spaces count).
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n')
  while (lines.length > 2 && lines.at(-1) === '') lines.pop()
  if (lines.length !== 2 || lines[0] === '' || lines[1] === '') throw new Error('Enter s on line 1 and t on line 2.')
  const [s, t] = lines
  if (s.length !== t.length) throw new Error('s and t must have the same length.')
  if (!/^[\x00-\x7f]*$/.test(s + t)) throw new Error('Use ASCII characters only.')
  if (s.length > VISUAL_LENGTH_LIMIT) throw new Error(`This visual traces strings of up to ${VISUAL_LENGTH_LIMIT} characters. The official limit is 50,000.`)
  return { s, t }
}

export function buildTrace({ s, t }) {
  const frames = []
  const sToT = new Map()
  const tToS = new Map()
  // Each frame copies the maps, so a frame never shows a later mapping.
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    why: extra.why ?? null,
    compare: extra.compare ?? null,
    s,
    t,
    k: extra.k ?? null,
    a: extra.a ?? null,
    b: extra.b ?? null,
    expected: extra.expected ?? null,
    result: extra.result ?? null,
    sToT: [...sToT].map(([from, to]) => ({ from, to })),
    tToS: [...tToS].map(([from, to]) => ({ from, to })),
  })
  const finish = (result, activeLine, message, extra = {}) => {
    snap('done', activeLine, message, { ...extra, result })
    return { input: { s, t }, result, frames }
  }

  const LOOP_WHY = 'We do this step and repeat it for every position, until either a position contradicts an earlier pair or every position has been checked in both directions.'
  snap('init', 1, `Check whether "${s}" and "${t}" are isomorphic.`, { why: LOOP_WHY })
  if (s.length !== t.length) {
    const compare = { left: { label: 'Length of s', value: s.length }, right: { label: 'Length of t', value: t.length }, op: '!=', verdict: 'Different lengths, so the answer is false.' }
    snap('length', 2, `Lengths ${s.length} and ${t.length} differ, so the answer is false.`, { compare, why: 'Replacing one letter with one letter never changes the length, so unequal lengths cannot be isomorphic.' })
    return finish(false, 2, 'Not isomorphic: the lengths differ.', { why: 'The check stops here because the lengths differ. No one-to-one replacement can turn a string into one of a different length.' })
  }
  snap('length', 2, `Lengths match (${s.length}), so compare every position.`, {
    compare: { left: { label: 'Length of s', value: s.length }, right: { label: 'Length of t', value: t.length }, op: '=', verdict: 'Equal, so the position-by-position check can start.' },
    why: `Both strings have ${s.length} characters, so every position in s has a partner position in t.`,
  })
  snap('setup', 3, 'Start with an empty map from s to t.', { why: 'The s-to-t map records which letter of t each letter of s must become. It starts empty, so nothing is fixed yet.' })
  snap('setup', 4, 'Start with an empty map from t to s.', { why: 'The t-to-s map records the reverse direction. Checking both maps catches a letter of s that would need two different targets, and a letter of t that would need two different sources.' })

  for (let k = 0; k < s.length; k++) {
    const a = s[k]
    const b = t[k]
    snap('pair', 6, `Position ${k}: "${a}" in s pairs with "${b}" in t.`, { k, a, b, why: `Position ${k} pairs "${a}" from s with "${b}" from t. Both directions must agree for this pair.` })

    if (sToT.has(a)) {
      const expected = sToT.get(a)
      const compare = { left: { label: `Earlier target of "${a}"`, value: expected }, right: { label: `Target here`, value: b }, op: expected === b ? '=' : '!=', verdict: expected === b ? 'Same target, so this position agrees.' : 'Different target, so the answer is false.' }
      snap('check', 7, `"${a}" is already mapped to "${expected}".`, { k, a, b, expected, compare, why: `"${a}" was mapped earlier, so this position must reuse that same target. The earlier target is "${expected}".` })
      if (expected !== b) {
        snap('conflict', 8, `"${a}" must map to "${expected}", but this position has "${b}".`, { k, a, b, expected, compare, why: `The loop stops here because "${a}" must map to "${expected}", but position ${k} has "${b}". One letter cannot have two targets.` })
        return finish(false, 8, `Not isomorphic at position ${k}.`, { k, a, b, expected, why: `The loop stops here at position ${k} because "${a}" would need two different targets.` })
      }
      snap('check', 8, `Consistent: "${a}" still maps to "${b}".`, { k, a, b, expected, compare, why: `The earlier mapping still agrees with position ${k}, so nothing changes in the s-to-t map.` })
    } else {
      sToT.set(a, b)
      snap('bind', 9, `Map "${a}" to "${b}".`, { k, a, b, why: `"${a}" has no target yet, so the new pair "${a}" to "${b}" is recorded in the s-to-t map.` })
    }

    if (tToS.has(b)) {
      const expected = tToS.get(b)
      const compare = { left: { label: `Earlier source of "${b}"`, value: expected }, right: { label: `Source here`, value: a }, op: expected === a ? '=' : '!=', verdict: expected === a ? 'Same source, so this position agrees.' : 'Different source, so the answer is false.' }
      snap('reverse', 10, `"${b}" is already mapped back to "${expected}".`, { k, a, b, expected, compare, why: `"${b}" was already reached from "${expected}", so this position must come from that same letter.` })
      if (expected !== a) {
        snap('conflict', 11, `"${b}" must come from "${expected}", but this position has "${a}".`, { k, a, b, expected, compare, why: `The loop stops here because "${b}" must come from "${expected}", but position ${k} has "${a}". Two source letters would break one-to-one.` })
        return finish(false, 11, `Not isomorphic at position ${k}.`, { k, a, b, expected, why: `The loop stops here at position ${k} because "${b}" would need two different sources.` })
      }
      snap('reverse', 11, `Consistent: "${b}" still comes from "${a}".`, { k, a, b, expected, compare, why: `The earlier source still agrees with position ${k}, so the t-to-s map is unchanged.` })
    } else {
      tToS.set(b, a)
      snap('bind', 12, `Map "${b}" back to "${a}".`, { k, a, b, why: `"${b}" has no source yet, so the new pair "${b}" back to "${a}" is recorded in the t-to-s map.` })
    }
  }

  return finish(true, 13, 'Every position is consistent in both directions. Isomorphic.', { why: `The loop stops here because every position from 0 to ${s.length - 1} has been checked and no pair conflicted in either direction.` })
}

export const code = [
  'FUNCTION isIsomorphic(s, t)',
  '  IF length(s) ≠ length(t) THEN RETURN FALSE',
  '  sToT ← empty map',
  '  tToS ← empty map',
  '  FOR k FROM 0 TO length(s) − 1',
  '    a ← s[k]; b ← t[k]',
  '    IF a is in sToT THEN',
  '      IF sToT[a] ≠ b THEN RETURN FALSE',
  '    ELSE sToT[a] ← b',
  '    IF b is in tToS THEN',
  '      IF tToS[b] ≠ a THEN RETURN FALSE',
  '    ELSE tToS[b] ← a',
  '  RETURN TRUE',
]

export const python = `def is_isomorphic(s, t):
    if len(s) != len(t):
        return False
    s_to_t = {}
    t_to_s = {}
    for a, b in zip(s, t):
        if a in s_to_t:
            if s_to_t[a] != b:
                return False
        else:
            s_to_t[a] = b
        if b in t_to_s:
            if t_to_s[b] != a:
                return False
        else:
            t_to_s[b] = a
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 6, 7: 7, 8: 8, 9: 11, 10: 12, 11: 13, 12: 16, 13: 17 }
