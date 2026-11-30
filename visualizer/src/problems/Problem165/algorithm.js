// Walk both revision lists in step, treating a missing revision as 0, and stop at the first
// revision that differs. Equal lists (after the implied zeros) return 0.

export const phases = [
  { id: 'init', label: 'Start', description: 'Read both version strings and set up the comparison.' },
  { id: 'split', label: 'Split revisions', description: 'Split each string at dots and read each revision as a whole number.' },
  { id: 'compare', label: 'Compare revision', description: 'Read the revision at this index from both versions. A missing revision counts as 0.' },
  { id: 'decide', label: 'First difference', description: 'The first differing revision decides the answer.' },
  { id: 'done', label: 'Complete', description: 'Return −1, 0 or 1.' },
]

// Official constraints (verified against local-reference/leetcode/raw): 1 <= length <= 500, only
// digits and '.', valid version numbers (no empty revision, no leading or trailing dot), and
// every revision fits in a 32-bit integer. Leading zeros are allowed.
// Input is a JSON object {"version1": "...", "version2": "..."}.
const REVISION_MAX = 2n ** 31n - 1n

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"version1":"1.2","version2":"1.10"}.')
  }
  if (!data || typeof data !== 'object' || typeof data.version1 !== 'string' || typeof data.version2 !== 'string') {
    throw new Error('version1 and version2 must both be strings.')
  }
  for (const key of ['version1', 'version2']) {
    const version = data[key]
    if (version.length < 1 || version.length > 500) throw new Error(`${key} must be 1 to 500 characters.`)
    if (!/^[0-9.]+$/.test(version)) throw new Error(`${key} may contain only digits and dots.`)
    if (version.startsWith('.') || version.endsWith('.') || version.includes('..')) {
      throw new Error(`${key} must not have empty revisions.`)
    }
    for (const revision of version.split('.')) {
      if (BigInt(revision) > REVISION_MAX) throw new Error(`${key} has a revision larger than a 32-bit integer.`)
    }
  }
  return { version1: data.version1, version2: data.version2 }
}

export function buildTrace({ version1, version2 }) {
  const frames = []
  const rev1 = version1.split('.')
  const rev2 = version2.split('.')
  const parts1 = rev1.map(text => BigInt(text))
  const parts2 = rev2.map(text => BigInt(text))
  const base = { version1, version2, rev1, rev2, parts1: parts1.map(String), parts2: parts2.map(String), i: null, a: null, b: null, result: null }
  // One reason per phase; frames that hold a pair of revisions also carry their comparison.
  const WHY = {
    init: 'Comparing revision by revision from the left finds the first place the versions differ.',
    split: 'Splitting at the dots turns each version into a list of whole-number revisions.',
    compare: 'Revisions are compared as numbers, not text, so 10 is greater than 2.',
    decide: 'The first differing revision decides the order, so later revisions no longer matter.',
    done: 'The comparison is settled, so we return the result.',
  }
  const push = fields => {
    const pair = fields.a !== undefined && fields.b !== undefined
      ? { left: { label: `Revision ${fields.i} of version1`, value: fields.a }, right: { label: `Revision ${fields.i} of version2`, value: fields.b },
          op: BigInt(fields.a) < BigInt(fields.b) ? '<' : BigInt(fields.a) > BigInt(fields.b) ? '>' : '=',
          verdict: BigInt(fields.a) < BigInt(fields.b) ? 'version1 is smaller here.' : BigInt(fields.a) > BigInt(fields.b) ? 'version1 is larger here.' : 'Equal here, so keep scanning.' }
      : null
    frames.push({ ...base, why: WHY[fields.phase], compare: pair, ...fields })
  }

  push({ phase: 'init', activeLine: 1, message: `Compare "${version1}" with "${version2}".` })
  push({ phase: 'split', activeLine: 4, message: `version1 has ${rev1.length} revisions, version2 has ${rev2.length}.` })

  const n = Math.max(parts1.length, parts2.length)
  for (let i = 0; i < n; i++) {
    const a = i < parts1.length ? parts1[i] : 0n
    const b = i < parts2.length ? parts2[i] : 0n
    push({ phase: 'compare', activeLine: 6, i, a: String(a), b: String(b), message: `Index ${i}: ${a} vs ${b}.` })
    if (a < b) {
      push({ phase: 'decide', activeLine: 8, i, a: String(a), b: String(b), message: `${a} < ${b}: version1 is smaller.` })
      push({ phase: 'done', activeLine: 8, i, a: String(a), b: String(b), result: -1, message: 'Return −1.' })
      return { input: { version1, version2 }, result: -1, frames }
    }
    if (a > b) {
      push({ phase: 'decide', activeLine: 9, i, a: String(a), b: String(b), message: `${a} > ${b}: version1 is larger.` })
      push({ phase: 'done', activeLine: 9, i, a: String(a), b: String(b), result: 1, message: 'Return 1.' })
      return { input: { version1, version2 }, result: 1, frames }
    }
  }
  push({ phase: 'done', activeLine: 10, result: 0, message: 'Every revision matches (missing revisions count as 0). Return 0.' })
  return { input: { version1, version2 }, result: 0, frames }
}

export const code = [
  'FUNCTION compareVersion(v1, v2)',
  '  parts1 ← integers of v1 split at "."',
  '  parts2 ← integers of v2 split at "."',
  '  n ← max(length(parts1), length(parts2))',
  '  FOR i FROM 0 TO n − 1',
  '    a ← parts1[i] if it exists, else 0',
  '    b ← parts2[i] if it exists, else 0',
  '    IF a < b THEN RETURN −1',
  '    IF a > b THEN RETURN 1',
  '  RETURN 0',
]

export const python = `def compare_version(v1, v2):
    parts1 = [int(p) for p in v1.split(".")]
    parts2 = [int(p) for p in v2.split(".")]
    n = max(len(parts1), len(parts2))
    for i in range(n):
        a = parts1[i] if i < len(parts1) else 0
        b = parts2[i] if i < len(parts2) else 0
        if a < b:
            return -1
        if a > b:
            return 1
    return 0`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 10, 10: 12 }
