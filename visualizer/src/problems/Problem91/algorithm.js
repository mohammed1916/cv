// Prefix dynamic programming: dp[i] counts the decodings of the first i digits.
export const phases = [
  { id: 'init', label: 'Start', description: 'Set dp[0] = 1 for the empty prefix and dp[1] = 1 for the first digit.' },
  { id: 'check', label: 'Leading zero', description: 'A string that starts with 0 cannot be decoded, so the answer is 0.' },
  { id: 'read', label: 'Read digits', description: 'For prefix length i, read the last one digit and the last two digits.' },
  { id: 'add_one', label: 'Single digit', description: 'A non-zero last digit decodes alone, so dp[i] gains dp[i-1] ways.' },
  { id: 'add_two', label: 'Pair', description: 'A pair from 10 to 26 decodes as one letter, so dp[i] gains dp[i-2] ways.' },
  { id: 'zero', label: 'No way', description: 'Neither choice is valid at this position, so dp[i] stays 0.' },
  { id: 'done', label: 'Complete', description: 'dp[n] counts every decoding of the whole string.' },
]

// Official constraints: 1 <= s.length <= 100 and s contains only digits.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s === '') throw new Error('Enter at least one digit.')
  if (!/^\d+$/.test(s)) throw new Error('Use the digits 0 to 9 only.')
  if (s.length > 100) throw new Error('The problem allows at most 100 digits.')
  return s
}

// The two values each comparison frame checks, taken from that frame's own digits; read and init frames compare nothing.
function compareFor(frame) {
  if (frame.phase === "check") return { left: { label: "First digit", value: frame.one }, right: { label: "Zero", value: 0 }, op: "=", verdict: "The string starts with zero, so no decoding exists." }
  if (frame.phase === "add_one") return { left: { label: "Digit", value: frame.one }, right: { label: "Zero", value: 0 }, op: "≠", verdict: "A non-zero digit decodes alone." }
  if (frame.phase === "add_two") return { left: { label: "Pair", value: frame.two }, right: { label: "Upper limit", value: 26 }, op: "≤", verdict: "The pair is between 10 and 26, so it decodes as one letter." }
  if (frame.phase === "zero") return { left: { label: "Digit", value: frame.one }, right: { label: "Zero", value: 0 }, op: "=", verdict: "The digit is zero and no valid pair ends here." }
  return null
}

export function buildTrace(s) {
  const n = s.length
  const frames = []
  let dp = []
  let known = 0
  const push = fields => {
    const frame = { i: null, one: null, two: null, result: null, ...fields, dp: dp.slice(0, known) }
    frames.push({ ...frame, compare: compareFor(frame) })
  }

  if (s[0] === '0') {
    push({ phase: 'check', activeLine: 2, one: 0, why: `The first digit is "${s[0]}", and no letter starts with zero, so the function returns 0 here.`, message: 'The string starts with "0", so no letter can begin it. The answer is 0.' })
    push({ phase: 'done', activeLine: 2, result: 0, why: 'The early return ends the function with 0, so no dp table is needed.', message: 'Return 0.' })
    return { input: s, result: 0, frames }
  }

  dp = Array(n + 1).fill(0)
  dp[0] = 1
  dp[1] = 1
  known = 2
  push({ phase: 'init', activeLine: 3, why: `The empty prefix has one decoding, so dp[0] = 1. The first digit "${s[0]}" is not zero, so it alone gives dp[1] = 1.`, message: `dp[0] = 1 (empty prefix). dp[1] = 1 because "${s[0]}" is not zero.` })

  for (let i = 2; i <= n; i++) {
    const one = Number(s[i - 1])
    const two = Number(s.slice(i - 2, i))
    dp[i] = 0
    known = i + 1
    push({ phase: 'read', activeLine: 5, i, one, two,
      why: `Prefix length ${i} is decided by its last digit "${s[i - 1]}" (${one}) and its last two digits "${s.slice(i - 2, i)}" (${two}).`,
      message: `i=${i}: one digit "${s[i - 1]}" = ${one}, two digits "${s.slice(i - 2, i)}" = ${two}.` })

    if (one !== 0) {
      dp[i] += dp[i - 1]
      push({ phase: 'add_one', activeLine: 6, i, one, two,
        why: `The digit ${one} is not zero, so it decodes alone and the ${dp[i - 1]} ways for prefix ${i - 1} carry over.`,
        message: `${one} is not zero, so dp[${i}] += dp[${i - 1}] (${dp[i - 1]}). dp[${i}] = ${dp[i]}.` })
    }
    if (two >= 10 && two <= 26) {
      dp[i] += dp[i - 2]
      push({ phase: 'add_two', activeLine: 7, i, one, two,
        why: `The pair ${two} is between 10 and 26, so it decodes as one letter and the ${dp[i - 2]} ways for prefix ${i - 2} carry over.`,
        message: `${two} is between 10 and 26, so dp[${i}] += dp[${i - 2}] (${dp[i - 2]}). dp[${i}] = ${dp[i]}.` })
    }
    if (one === 0 && !(two >= 10 && two <= 26)) {
      push({ phase: 'zero', activeLine: 8, i, one, two,
        why: `The digit ${one} cannot stand alone, and the pair ${two} is outside 10 to 26, so prefix ${i} has no decoding.`,
        message: `"${s[i - 1]}" cannot stand alone and "${s.slice(i - 2, i)}" is not a valid pair, so dp[${i}] = 0.` })
    }
  }

  push({ phase: 'done', activeLine: 9, i: n, result: dp[n], why: `The last table entry dp[${n}] = ${dp[n]} counts every decoding of the whole string, so it is returned.`, message: `dp[${n}] = ${dp[n]}. There are ${dp[n]} ways to decode "${s}".` })
  return { input: s, result: dp[n], frames }
}

export const code = [
  'FUNCTION numDecodings(s)',
  "  IF s[0] = '0' THEN RETURN 0",
  '  dp[0] ← 1; dp[1] ← 1',
  '  FOR i ← 2 TO length(s)',
  '    one ← value of s[i-1]; two ← value of s[i-2..i-1]',
  '    IF one ≠ 0 THEN dp[i] ← dp[i] + dp[i-1]',
  '    IF 10 ≤ two ≤ 26 THEN dp[i] ← dp[i] + dp[i-2]',
  '    IF one = 0 AND two is invalid THEN dp[i] stays 0',
  '  RETURN dp[length(s)]',
]

export const python = `class Solution:
    def numDecodings(self, s):
        if not s or s[0] == "0":
            return 0
        n = len(s)
        dp = [0] * (n + 1)
        dp[0] = 1
        dp[1] = 1
        for i in range(2, n + 1):
            one = int(s[i - 1])
            two = int(s[i - 2:i])
            if one != 0:
                dp[i] += dp[i - 1]
            if 10 <= two <= 26:
                dp[i] += dp[i - 2]
        return dp[n]`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 2, 2: 3, 3: 7, 4: 9, 5: 10, 6: 12, 7: 14, 8: 14, 9: 16 }
