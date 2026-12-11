export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj.s !== 'string' || typeof obj.t !== 'string') throw new Error('Use an object with string fields s and t.')
  const { s, t } = obj
  if (s.length < 1 || s.length > 12 || t.length < 1 || t.length > 16) throw new Error('Use s with 1 to 12 letters and t with 1 to 16 letters.')
  if (!/^[a-z]+$/.test(s) || !/^[a-z]+$/.test(t)) throw new Error('Both strings must use lowercase letters a to z only.')
  return { s, t }
}

// Reference solution (the user's Python). Every frame names the Python line it executes.
export const python = `class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:

        def find_suffix_matches():
            suffix = [-1] * (len(s) + 1)
            suffix[len(s)] = len(t)

            target_index = len(t) - 1

            for source_index in range(len(s) - 1, 0, -1):
                while target_index >= 0 and t[target_index] != s[source_index]:
                    target_index -= 1

                if target_index < 0:
                    break

                suffix[source_index] = target_index
                target_index -= 1

            return suffix

        def find_next_match(source_index, target_index):
            while target_index < len(t) and t[target_index] != s[source_index]:
                target_index += 1

            return target_index

        def has_available_position(left, right):
            return right - left >= 2

        if len(s) > len(t):
            return False

        suffix = find_suffix_matches()

        target_index = -1

        for source_index in range(len(s)):

            if has_available_position(target_index, suffix[source_index + 1]):
                return True

            target_index = find_next_match(source_index, target_index + 1)

            if target_index == len(t):
                break

        return False`

// Pseudocode steps: each one is tied to the Python line it mirrors.
// `key` is used by buildTrace; `py` is the 1-based line in `python`.
const STEPS = [
  { key: 'header', py: 2, text: 'canMakeSubsequence(s, t)' },
  { key: 'guard', py: 31, text: 'if len(s) > len(t) then' },
  { key: 'guardFalse', py: 32, text: '  return false' },
  { key: 'suffixInit', py: 5, text: 'suffix = array of n+1 values, all -1' },
  { key: 'suffixEnd', py: 6, text: 'suffix[n] = m' },
  { key: 'suffixTarget', py: 8, text: 'target = m - 1' },
  { key: 'suffixLoop', py: 10, text: 'for j from n-1 down to 1' },
  { key: 'suffixSkip', py: 11, text: '  while target >= 0 and t[target] != s[j]' },
  { key: 'suffixDec', py: 12, text: '    target = target - 1' },
  { key: 'suffixStopCheck', py: 14, text: '  if target < 0' },
  { key: 'suffixBreak', py: 15, text: '    break' },
  { key: 'suffixSet', py: 17, text: '  suffix[j] = target' },
  { key: 'suffixAdvance', py: 18, text: '  target = target - 1' },
  { key: 'suffixReturn', py: 20, text: 'return suffix' },
  { key: 'suffixCall', py: 34, text: 'suffix = find_suffix_matches()' },
  { key: 'targetInit', py: 36, text: 'target = -1' },
  { key: 'loop', py: 38, text: 'for i from 0 to n-1' },
  { key: 'tryCheck', py: 40, text: '  if has_available_position(target, suffix[i+1])' },
  { key: 'tryTrue', py: 41, text: '    return true' },
  { key: 'advance', py: 43, text: '  target = find_next_match(i, target+1)' },
  { key: 'exhausted', py: 45, text: '  if target == m' },
  { key: 'breakLine', py: 46, text: '    break' },
  { key: 'returnFalse', py: 48, text: 'return false' },
]

const CODE_LINE = Object.fromEntries(STEPS.map((step, index) => [step.key, index + 1]))
const PHASE_OF = {
  header: 'check', guard: 'check', guardFalse: 'done',
  suffixInit: 'suffix', suffixEnd: 'suffix', suffixTarget: 'suffix', suffixLoop: 'suffix', suffixSkip: 'suffix',
  suffixDec: 'suffix', suffixStopCheck: 'suffix', suffixBreak: 'suffix', suffixSet: 'suffix', suffixAdvance: 'suffix',
  suffixReturn: 'suffix', suffixCall: 'suffix',
  targetInit: 'try', loop: 'try', tryCheck: 'try', tryTrue: 'done',
  advance: 'prefix', exhausted: 'prefix', breakLine: 'prefix', returnFalse: 'done',
}

export const code = STEPS.map(step => step.text).join('\n')
export const pythonLineMap = Object.fromEntries(STEPS.map((step, index) => [index + 1, step.py]))
export const pythonStepLines = Object.fromEntries(STEPS.map(step => [step.key, step.py]))

// Trace of the reference. `i` is source_index (or j in the suffix pass), `target` is the
// Python variable target_index in the function that is running, `suffix` is a snapshot.
export function buildTrace(input) {
  const { s, t } = input
  const n = s.length
  const m = t.length
  const frames = []
  let suffix = null
  let target = -1
  let i = -1
  const push = (key, message, extra = {}) => frames.push({
    pythonLine: pythonStepLines[key], activeLine: CODE_LINE[key], phase: PHASE_OF[key],
    i, target, suffix: suffix ? suffix.slice() : null, left: null, right: null, found: null, message, ...extra,
  })

  push('guard', n > m ? `len(s) = ${n} is more than len(t) = ${m}, so s cannot fit.` : `len(s) = ${n} is at most len(t) = ${m}, so the check passes.`)
  if (n > m) {
    push('guardFalse', 'Return false: s is longer than t.', { found: false })
    return { input, result: false, frames }
  }

  push('suffixCall', 'Call find_suffix_matches() to fill the suffix array from the right.')
  suffix = Array(n + 1).fill(-1)
  push('suffixInit', `suffix has ${n + 1} slots, all -1.`)
  suffix[n] = m
  push('suffixEnd', `suffix[${n}] = ${m}: the empty suffix can start after the end of t.`)
  let scan = m - 1
  target = scan
  push('suffixTarget', `The scan pointer starts at the last letter of t (${scan}).`)
  for (let j = n - 1; j >= 1; j--) {
    i = j
    push('suffixLoop', `Scan s[${j}] = ${s[j]} from the right.`)
    for (;;) {
      const moving = scan >= 0 && t[scan] !== s[j]
      target = scan
      push('suffixSkip', moving ? `t[${scan}] = ${t[scan]} is not ${s[j]}, so keep moving left.` : `Stop at t[${scan}] = ${scan >= 0 ? t[scan] : 'nothing'}, which ${scan < 0 ? 'ran out' : 'matches'} s[${j}].`)
      if (!moving) break
      scan -= 1
      target = scan
      push('suffixDec', `Move the pointer left to ${scan}.`)
    }
    push('suffixStopCheck', scan < 0 ? `No match for s[${j}] remains in t.` : `Pointer ${scan} is still a valid position.`)
    if (scan < 0) {
      push('suffixBreak', `s[${j}] and everything to its left cannot start a suffix match, so the rest stays -1.`)
      break
    }
    suffix[j] = scan
    push('suffixSet', `suffix[${j}] = ${scan}: the suffix from s[${j}] can start no later than t[${scan}].`)
    scan -= 1
    target = scan
    push('suffixAdvance', `Step left past ${scan + 1} for the next letter of s.`)
  }
  push('suffixReturn', `Return suffix = [${suffix.join(', ')}].`)

  target = -1
  push('targetInit', 'target_index starts at -1: nothing of t is used yet.')
  for (let k = 0; k < n; k++) {
    i = k
    push('loop', `Source index ${k}: s[${k}] = ${s[k]} is the letter that may be replaced.`)
    const left = target
    const right = suffix[k + 1]
    const available = right - left >= 2
    push('tryCheck', available
      ? `right - left = ${right} - ${left} = ${right - left} >= 2, so position ${left + 1} to ${right - 1} of t fits a replacement.`
      : `right - left = ${right} - ${left} = ${right - left} is below 2, so there is no room.`,
    { left, right, found: available })
    if (available) {
      push('tryTrue', 'A replacement at this position makes s a subsequence of t.', { left, right, found: true })
      return { input, result: true, frames }
    }
    let next = target + 1
    while (next < m && t[next] !== s[k]) next++
    target = next
    push('advance', next < m ? `find_next_match returns ${next}, the next match of s[${k}] in t.` : `find_next_match runs past the end of t, so it returns ${m}.`)
    push('exhausted', `Is target ${target} equal to m = ${m}?`)
    if (target === m) {
      push('breakLine', 'The greedy prefix cannot match any further letter, so stop the loop.')
      break
    }
  }
  push('returnFalse', 'No single replacement works.', { found: false })
  return { input, result: false, frames }
}

// Alternative 1: for each replacement position, run two pointers: greedy from the left for the
// prefix and greedy from the right for the suffix. No suffix array is stored.
export function solveTwoPointerPerPosition(s, t) {
  const n = s.length
  const m = t.length
  if (n > m) return false
  for (let r = 0; r < n; r++) {
    let a = 0
    let prefixOk = true
    for (let k = 0; k < r; k++) {
      while (a < m && t[a] !== s[k]) a++
      if (a === m) { prefixOk = false; break }
      a++
    }
    if (!prefixOk) return false
    let b = m - 1
    let suffixOk = true
    for (let k = n - 1; k > r; k--) {
      while (b >= 0 && t[b] !== s[k]) b--
      if (b < 0) { suffixOk = false; break }
      b--
    }
    if (suffixOk && a <= b) return true
  }
  return false
}

// Alternative 2: brute force over every increasing choice of n positions in t. A choice works
// when at most one of its letters differs from s, because that one letter can be replaced.
export function solveBruteForcePositions(s, t) {
  const n = s.length
  const m = t.length
  if (n > m) return false
  const choose = (k, from, mismatches) => {
    if (k === n) return true
    for (let p = from; p <= m - (n - k); p++) {
      const next = mismatches + (t[p] !== s[k] ? 1 : 0)
      if (next > 1) continue
      if (choose(k + 1, p + 1, next)) return true
    }
    return false
  }
  return choose(0, 0, 0)
}

// Alternative 3: one pass over t with two states. "clean" is the longest prefix of s matched with
// no replacement; "used" is the longest prefix matched after the replacement was spent.
export function solveTwoStateScan(s, t) {
  const n = s.length
  let clean = 0
  let used = 0
  for (const c of t) {
    const prevClean = clean
    const prevUsed = used
    if (prevClean < n && s[prevClean] === c) clean = prevClean + 1
    if (prevUsed < n && s[prevUsed] === c) used = prevUsed + 1
    if (prevClean < n) used = Math.max(used, prevClean + 1)
    if (clean === n || used === n) return true
  }
  return clean === n || used === n
}

// Alternative 4: keep two positions in t. "a" is the first free index after matching s without a
// replacement; "b" is the same after at most one replacement. Each letter of s moves both with indexOf.
export function solveNextOccurrencePointers(s, t) {
  const m = t.length
  if (s.length > m) return false
  let a = -1
  let b = -1
  for (const ch of s) {
    const nb = t.indexOf(ch, b + 1)
    b = Math.min(a + 1, nb === -1 ? m : nb)
    const na = t.indexOf(ch, a + 1)
    a = na === -1 ? m : na
    if (b >= m) return false
  }
  return true
}

export const alternatives = [
  {
    id: 'two-pointer-per-position',
    name: 'Two pointers for each position',
    intuition: 'Try each position of s as the replaced one. Match the letters before it greedily from the left and the letters after it greedily from the right, then check that a free letter of t lies between the two. Simple, with no suffix array, but it rescans for every position.',
    time: 'O(n(n + m))',
    space: 'O(1)',
    code: `can make a subsequence(s, t)
  if len(s) > len(t) then return false
  for each r in s
    a = 0, b = m - 1
    match s[0..r-1] greedily from the left, moving a past each match
    if that fails then return false
    match s[r+1..] greedily from the right, moving b left past each match
    if that fails then continue
    if a <= b then return true
  return false`,
    python: `def can_make_subsequence(s, t):
    n, m = len(s), len(t)
    if n > m:
        return False
    for r in range(n):
        a = 0
        prefix_ok = True
        for k in range(r):
            while a < m and t[a] != s[k]:
                a += 1
            if a == m:
                prefix_ok = False
                break
            a += 1
        if not prefix_ok:
            return False
        b = m - 1
        suffix_ok = True
        for k in range(n - 1, r, -1):
            while b >= 0 and t[b] != s[k]:
                b -= 1
            if b < 0:
                suffix_ok = False
                break
            b -= 1
        if suffix_ok and a <= b:
            return True
    return False`,
  },
  {
    id: 'brute-force-positions',
    name: 'Brute force over subsequence positions',
    intuition: 'Enumerate every increasing set of n positions in t, which is exactly the set of places s could be matched. Allow one letter to differ from s, since the replacement can be any letter. Exact, but exponential, so it is only for small inputs.',
    time: 'O(C(m, n) * n)',
    space: 'O(n)',
    code: `can make a subsequence(s, t)
  if len(s) > len(t) then return false
  choose positions p1 < p2 < ... < pn in t
    count the letters where t[pk] differs from s[k]
    skip the choice once the count passes 1
    if all n positions are chosen then return true
  return false`,
    python: `def can_make_subsequence(s, t):
    n, m = len(s), len(t)
    if n > m:
        return False

    def choose(k, start, mismatches):
        if k == n:
            return True
        for p in range(start, m - (n - k) + 1):
            next_mismatches = mismatches + (t[p] != s[k])
            if next_mismatches > 1:
                continue
            if choose(k + 1, p + 1, next_mismatches):
                return True
        return False

    return choose(0, 0, 0)`,
  },
  {
    id: 'two-state-scan',
    name: 'One pass over t with two states',
    intuition: 'Read t once and keep two counts: how much of s is matched with no replacement, and how much is matched after the single replacement. A letter of t either extends the first count, extends the second, or spends the replacement on the next letter of s. Both counts only grow, so the answer is known as soon as either reaches the end of s.',
    time: 'O(m)',
    space: 'O(1)',
    code: `can make a subsequence(s, t)
  clean = 0, used = 0
  for each letter c of t
    keep the old values of clean and used
    if s[clean] == c then clean moves forward
    if s[used] == c then used moves forward
    used = max(used, old clean + 1)   the replacement is spent on s[old clean]
    if clean or used reached len(s) then return true
  return clean or used reached len(s)`,
    python: `def can_make_subsequence(s, t):
    n = len(s)
    clean = 0
    used = 0
    for c in t:
        prev_clean = clean
        prev_used = used
        if prev_clean < n and s[prev_clean] == c:
            clean = prev_clean + 1
        if prev_used < n and s[prev_used] == c:
            used = prev_used + 1
        if prev_clean < n:
            used = max(used, prev_clean + 1)
        if clean == n or used == n:
            return True
    return clean == n or used == n`,
  },
  {
    id: 'next-occurrence-pointers',
    name: 'Next occurrence with two pointers',
    intuition: 'Track the earliest possible place in t for the letters of s matched so far, once without a replacement (a) and once with one (b). For each letter, look for its next occurrence after each pointer with find, and keep the better of "match normally" and "replace here". Easy to read, but each find can rescan t, so it is slower than the one-pass scan.',
    time: 'O(n * m)',
    space: 'O(1)',
    code: `can make a subsequence(s, t)
  if len(s) > len(t) then return false
  a = -1, b = -1
  for each letter c of s
    nb = next index of c in t after b
    b = min(a + 1, nb or len(t))          replace here, or match normally
    na = next index of c in t after a
    a = na or len(t)
    if b >= len(t) then return false
  return true`,
    python: `def can_make_subsequence(s, t):
    m = len(t)
    if len(s) > m:
        return False
    a = -1
    b = -1
    for ch in s:
        nb = t.find(ch, b + 1)
        b = min(a + 1, m if nb == -1 else nb)
        na = t.find(ch, a + 1)
        a = m if na == -1 else na
        if b >= m:
            return False
    return True`,
  },
]
