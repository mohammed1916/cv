// Fixed-size sliding window: keep letter counts of the window in s2 and compare them with the counts of s1.
export const VISUAL_MAX_S2 = 24

export const phases = [
  { id: 'reject', label: 'Too long', description: 'If s1 is longer than s2, no window can match.' },
  { id: 'initialize', label: 'Initialize', description: 'Count the letters of s1 (need) and the first window of s2 (have).' },
  { id: 'check', label: 'Compare', description: 'Equal counts mean the window is a permutation of s1.' },
  { id: 'expand', label: 'Expand', description: 'Add the letter entering on the right of the window.' },
  { id: 'shrink', label: 'Shrink', description: 'Remove the letter leaving on the left so the window keeps length |s1|.' },
  { id: 'match', label: 'Match', description: 'The window counts equal the counts of s1, so return true.' },
  { id: 'done', label: 'Complete', description: 'Return whether any window matched.' },
]

// Input: JSON object {"s1": "...", "s2": "..."} with lowercase letters only.
// Official constraints: 1 <= s1.length, s2.length <= 10^4, and lowercase English letters (checked against local-reference raw text).
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"s1": "ab", "s2": "eidbaooo"}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object with s1 and s2.')
  const { s1, s2 } = data
  for (const [name, value] of [['s1', s1], ['s2', s2]]) {
    if (typeof value !== 'string' || value.length < 1 || value.length > 10000) throw new Error(`${name} must be a string of 1 to 10^4 characters.`)
    if (!/^[a-z]+$/.test(value)) throw new Error(`${name} must contain only lowercase English letters.`)
  }
  if (s2.length > VISUAL_MAX_S2) throw new Error(`Visual limit: the window view shows at most ${VISUAL_MAX_S2} characters of s2.`)
  return { s1, s2 }
}

function countLetters(text) {
  const counts = {}
  for (const letter of text) counts[letter] = (counts[letter] ?? 0) + 1
  return counts
}

function withoutZeros(counts) {
  const out = {}
  for (const [letter, count] of Object.entries(counts)) if (count > 0) out[letter] = count
  return out
}

export function buildTrace({ s1, s2 }) {
  const k = s1.length
  const frames = []
  const push = fields => frames.push({
    window: null, enter: null, leave: null, found: false, matchStart: null, need: {}, have: {}, ...fields,
  })
  const need = countLetters(s1)

  // The comparison: how many letters have different counts in the window and in s1.
  const compareCounts = (window, have) => ({
    left: { label: `Letters off in "${window}"`, value: mismatchCount(have, need) },
    right: { label: 'Allowed off', value: 0 },
    op: mismatchCount(have, need) === 0 ? '=' : '≠',
    verdict: mismatchCount(have, need) === 0 ? 'Every letter count matches, so this window is a permutation of s1.' : 'Some counts differ, so keep sliding.',
  })

  if (k > s2.length) {
    push({ phase: 'reject', activeLine: 2, need: withoutZeros(need), why: `s1 has ${k} letters and s2 has only ${s2.length}. The loop never starts, so the function stops here with false.`, message: `|s1| = ${k} is longer than |s2| = ${s2.length}, so no window can match.` })
    push({ phase: 'done', activeLine: 10, found: false, why: 'The function stops here with false because no window of s2 can be as long as s1.', message: 'Done: false.' })
    return { input: { s1, s2 }, result: false, frames }
  }

  const have = countLetters(s2.slice(0, k))
  push({ phase: 'initialize', activeLine: 3, window: [0, 0], need: withoutZeros(need), have: {}, why: `We record how many of each letter s1 needs. This target stays fixed while the window moves.`, message: `need = letter counts of s1 = "${s1}".` })
  push({ phase: 'initialize', activeLine: 4, window: [0, k], need: withoutZeros(need), have: withoutZeros(have), why: `The first window of length ${k} is "${s2.slice(0, k)}". We count its letters so we can compare them with the target.`, message: `have = counts of the first window "${s2.slice(0, k)}".` })
  if (matches(have, need)) {
    push({ phase: 'match', activeLine: 5, window: [0, k], need: withoutZeros(need), have: withoutZeros(have), found: true, matchStart: 0, why: `The first window "${s2.slice(0, k)}" already has the same letter counts as s1, so it is a permutation and we can stop.`, compare: compareCounts(s2.slice(0, k), have), message: 'have = need at the first window: true.' })
    push({ phase: 'done', activeLine: 10, window: [0, k], found: true, matchStart: 0, need: withoutZeros(need), have: withoutZeros(have), why: 'The loop stops here because the first window already matched. The answer is true.', message: 'Done: true.' })
    return { input: { s1, s2 }, result: true, frames }
  }
  push({ phase: 'check', activeLine: 5, window: [0, k], need: withoutZeros(need), have: withoutZeros(have), why: `The first window "${s2.slice(0, k)}" does not match yet, so we slide it one step to the right.`, compare: compareCounts(s2.slice(0, k), have), message: 'have ≠ need, so slide the window.' })

  for (let i = k; i < s2.length; i++) {
    const entering = s2[i]
    const leaving = s2[i - k]
    const lo = i - k
    have[entering] = (have[entering] ?? 0) + 1
    push({ phase: 'expand', activeLine: 7, window: [lo, i + 1], enter: i, leave: null, need: withoutZeros(need), have: withoutZeros(have), why: `The window grows on the right: '${entering}' at index ${i} joins the counts, so that letter now appears ${have[entering]} time${have[entering] === 1 ? '' : 's'} in the window.`, message: `Add '${entering}' from index ${i}.` })
    have[leaving] -= 1
    push({ phase: 'shrink', activeLine: 8, window: [lo + 1, i + 1], enter: i, leave: i - k, need: withoutZeros(need), have: withoutZeros(have), why: `The window must keep length ${k}, so '${leaving}' at index ${i - k} leaves from the left. The new window is "${s2.slice(lo + 1, i + 1)}".`, message: `Remove '${leaving}' from index ${i - k}: the window is now "${s2.slice(lo + 1, i + 1)}".` })
    if (matches(have, need)) {
      push({ phase: 'match', activeLine: 9, window: [lo + 1, i + 1], enter: i, leave: i - k, need: withoutZeros(need), have: withoutZeros(have), found: true, matchStart: lo + 1, why: `The window "${s2.slice(lo + 1, i + 1)}" has exactly the letter counts of s1, so it is a permutation of s1.`, compare: compareCounts(s2.slice(lo + 1, i + 1), have), message: `have = need for "${s2.slice(lo + 1, i + 1)}": true.` })
      push({ phase: 'done', activeLine: 10, window: [lo + 1, i + 1], found: true, matchStart: lo + 1, need: withoutZeros(need), have: withoutZeros(have), why: `The loop stops here because a window matched at index ${lo + 1}. The answer is true.`, message: 'Done: true.' })
      return { input: { s1, s2 }, result: true, frames }
    }
    push({ phase: 'check', activeLine: 9, window: [lo + 1, i + 1], enter: i, leave: i - k, need: withoutZeros(need), have: withoutZeros(have), why: `The window "${s2.slice(lo + 1, i + 1)}" still has different letter counts from s1, so the search continues.`, compare: compareCounts(s2.slice(lo + 1, i + 1), have), message: `have ≠ need for "${s2.slice(lo + 1, i + 1)}".` })
  }
  push({ phase: 'done', activeLine: 10, window: null, found: false, need: withoutZeros(need), have: withoutZeros(have), why: 'The loop stops here because every window has been checked and none matched. The answer is false.', message: 'Done: no window is a permutation of s1, so false.' })
  return { input: { s1, s2 }, result: false, frames }
}

function mismatchCount(have, need) {
  const keys = new Set([...Object.keys(have), ...Object.keys(need)])
  let count = 0
  for (const key of keys) if ((have[key] ?? 0) !== (need[key] ?? 0)) count++
  return count
}

function matches(have, need) {
  const keys = new Set([...Object.keys(have), ...Object.keys(need)])
  for (const key of keys) if ((have[key] ?? 0) !== (need[key] ?? 0)) return false
  return true
}

export const code = [
  'FUNCTION checkInclusion(s1, s2)',
  '  IF length(s1) > length(s2) THEN RETURN false',
  '  need ← letter counts of s1',
  '  have ← letter counts of the first length(s1) letters of s2',
  '  IF have = need THEN RETURN true',
  '  FOR i FROM length(s1) TO length(s2) − 1',
  '    ADD s2[i] TO have',
  '    REMOVE s2[i − length(s1)] FROM have',
  '    IF have = need THEN RETURN true',
  '  RETURN false',
]

export const python = `from collections import Counter

class Solution:
    def checkInclusion(self, s1, s2):
        if len(s1) > len(s2):
            return False
        need = Counter(s1)
        have = Counter(s2[:len(s1)])
        if have == need:
            return True
        for i in range(len(s1), len(s2)):
            have[s2[i]] += 1
            out = s2[i - len(s1)]
            have[out] -= 1
            if have[out] == 0:
                del have[out]
            if have == need:
                return True
        return False`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 3, 2: 4, 3: 6, 4: 7, 5: 8, 6: 10, 7: 11, 8: 13, 9: 15, 10: 16 }
