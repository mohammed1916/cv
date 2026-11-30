// Palindrome Number without string conversion: reverse the right half of the digits and compare.
const INT_MIN = -(2 ** 31)
const INT_MAX = 2 ** 31 - 1

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with the original x and rev = 0.' },
  { id: 'negative', label: 'Negative', description: 'A negative number cannot be a palindrome because its minus sign has no partner.' },
  { id: 'trailing_zero', label: 'Trailing zero', description: 'A non-zero number ending in 0 would need a leading 0, so it is not a palindrome.' },
  { id: 'state', label: 'Set rev', description: 'Start the reversed half with rev = 0.' },
  { id: 'check', label: 'Loop test', description: 'Continue while x is still larger than rev, so the right half has not been reached.' },
  { id: 'build', label: 'Move digit', description: 'Take the last digit of x and append it to rev.' },
  { id: 'advance', label: 'Drop digit', description: 'Remove that digit from x.' },
  { id: 'compare', label: 'Compare', description: 'Even length: x = rev. Odd length: x = rev div 10, which drops the middle digit.' },
  { id: 'done', label: 'Complete', description: 'Return the verdict.' },
]

// Official constraint: x is a 32-bit signed integer.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  if (!/^[+-]?\d+$/.test(trimmed)) throw new Error('Enter a whole number, for example 121.')
  const value = Number(trimmed)
  if (!Number.isSafeInteger(value) || value < INT_MIN || value > INT_MAX) {
    throw new Error(`x must be a 32-bit signed integer, from ${INT_MIN} to ${INT_MAX}.`)
  }
  return value
}

export function buildTrace(original) {
  const frames = []
  let x = original
  let rev = 0
  let iteration = 0
  const emit = fields => frames.push({ x, rev, original, digit: null, nextRev: null, iteration, continues: null, evenMatch: null, oddMatch: null, answer: null, why: null, compare: null, ...fields })

  emit({ phase: 'init', activeLine: 1, why: 'A palindrome reads the same both ways, so we need the original value first.', message: `Start with x = ${original} and rev = 0.` })

  if (x < 0) {
    emit({ phase: 'negative', activeLine: 2, answer: false, why: 'A minus sign has no matching end digit, so a negative number cannot be a palindrome.',
      compare: { left: { label: 'x', value: x }, right: { label: 'zero', value: 0 }, op: '<', verdict: 'Negative, so the answer is false.' },
      message: 'x is negative, so return false.' })
    emit({ phase: 'done', activeLine: 2, answer: false, why: 'The answer is decided, so we return it.', message: 'Return false.' })
    return { input: original, result: false, frames }
  }

  if (x !== 0 && x % 10 === 0) {
    emit({ phase: 'trailing_zero', activeLine: 3, answer: false, why: 'A number ending in 0 would need a leading 0 to match, which is impossible.',
      compare: { left: { label: 'x mod 10', value: x % 10 }, right: { label: 'zero', value: 0 }, op: '=', verdict: 'Ends in 0 but is not 0, so the answer is false.' },
      message: `${x} ends in 0 but is not 0, so return false.` })
    emit({ phase: 'done', activeLine: 3, answer: false, why: 'The answer is decided, so we return it.', message: 'Return false.' })
    return { input: original, result: false, frames }
  }

  emit({ phase: 'state', activeLine: 4, why: 'We build the reversed right half in rev, starting from zero.', message: 'Set rev = 0. The loop will move digits from x into rev.' })

  while (true) {
    const continues = x > rev
    emit({ phase: 'check', activeLine: 5, continues,
      why: 'We keep moving digits while x is still larger than the reversed half, so the middle has not been passed.',
      compare: { left: { label: 'x', value: x }, right: { label: 'rev', value: rev }, op: '>', verdict: continues ? 'Still larger, so keep moving digits.' : 'Not larger, so the right half is reached.' },
      message: continues
        ? `Check x > rev: ${x} > ${rev}, so keep moving digits.`
        : `Check x > rev: ${x} > ${rev} is false, so the right half is reached.` })
    if (!continues) break

    const digit = x % 10
    const nextRev = rev * 10 + digit
    emit({ phase: 'build', activeLine: 6, digit, nextRev,
      why: 'Appending the last digit of x to rev builds the reversed right half one digit at a time.',
      message: `Append digit ${digit}: rev = ${rev} × 10 + ${digit} = ${nextRev}.` })
    rev = nextRev

    x = Math.trunc(x / 10)
    iteration += 1
    emit({ phase: 'advance', activeLine: 7, digit,
      why: 'Removing the last digit from x shrinks the left half, so the next check sees the remaining digits.',
      message: `Drop digit ${digit} from x. Now x = ${x} and rev = ${rev}.` })
  }

  const evenMatch = x === rev
  const oddMatch = x === Math.trunc(rev / 10)
  const result = evenMatch || oddMatch
  emit({ phase: 'compare', activeLine: 8, evenMatch, oddMatch, answer: result,
    why: 'An even-length number matches when x equals rev; an odd-length one matches when x equals rev without its middle digit.',
    compare: { left: { label: 'x', value: x }, right: { label: 'rev', value: rev }, op: '=', verdict: evenMatch ? 'Equal, so an even-length palindrome.' : oddMatch ? 'Equal after dropping the middle digit, so an odd-length palindrome.' : 'Not equal either way, so not a palindrome.' },
    message: `Compare: x = ${x}, rev = ${rev}, rev div 10 = ${Math.trunc(rev / 10)}. Result ${result}.` })
  emit({ phase: 'done', activeLine: 8, evenMatch, oddMatch, answer: result, why: 'The comparison is finished, so we return the verdict.', message: `Return ${result}.` })
  return { input: original, result, frames }
}

export const code = [
  'FUNCTION isPalindrome(x)',
  '  IF x < 0 THEN RETURN false',
  '  IF x ≠ 0 AND x mod 10 = 0 THEN RETURN false',
  '  rev ← 0',
  '  WHILE x > rev',
  '    rev ← rev × 10 + (x mod 10)',
  '    x ← x div 10',
  '  RETURN x = rev OR x = rev div 10',
]

export const python = `class Solution:
    def isPalindrome(self, x: int) -> bool:
        if x < 0:
            return False
        if x != 0 and x % 10 == 0:
            return False
        rev = 0
        while x > rev:
            rev = rev * 10 + x % 10
            x //= 10
        return x == rev or x == rev // 10`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 2, 2: 3, 3: 5, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11 }
