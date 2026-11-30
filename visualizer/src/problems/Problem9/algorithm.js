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

  emit({ phase: 'init', activeLine: 1, why: `Checking ${original} means comparing its digits from both ends, so we start from the value itself.`, message: `Start with x = ${original} and rev = 0.` })

  if (x < 0) {
    emit({ phase: 'negative', activeLine: 2, answer: false, why: `${original} starts with a minus sign that has no matching last character, so it cannot read the same both ways.`,
      compare: { left: { label: 'x', value: x }, right: { label: 'zero', value: 0 }, op: '<', verdict: 'Negative, so the answer is false.' },
      message: 'x is negative, so return false.' })
    emit({ phase: 'done', activeLine: 2, answer: false, why: `Because ${original} is negative, the verdict is false and the check stops here.`, message: 'Return false.' })
    return { input: original, result: false, frames }
  }

  if (x !== 0 && x % 10 === 0) {
    emit({ phase: 'trailing_zero', activeLine: 3, answer: false, why: `${original} ends in 0, so its reversed form would start with 0, which no number can begin with.`,
      compare: { left: { label: 'x mod 10', value: x % 10 }, right: { label: 'zero', value: 0 }, op: '=', verdict: 'Ends in 0 but is not 0, so the answer is false.' },
      message: `${x} ends in 0 but is not 0, so return false.` })
    emit({ phase: 'done', activeLine: 3, answer: false, why: `Because ${original} ends in 0, the verdict is false and the check stops here.`, message: 'Return false.' })
    return { input: original, result: false, frames }
  }

  emit({ phase: 'state', activeLine: 4, why: `The first digit moved into rev will be the last digit of ${original}, so rev starts empty at 0.`, message: 'Set rev = 0. The loop will move digits from x into rev.' })

  while (true) {
    const continues = x > rev
    emit({ phase: 'check', activeLine: 5, continues,
      why: continues
        ? `x is ${x} and rev is ${rev}, so x still holds more digits than the reversed half.`
        : `x is ${x} and rev is ${rev}, so the reversed half has caught up with the rest of x.`,
      compare: { left: { label: 'x', value: x }, right: { label: 'rev', value: rev }, op: '>', verdict: continues ? 'Still larger, so keep moving digits.' : 'Not larger, so the right half is reached.' },
      message: continues
        ? `Check x > rev: ${x} > ${rev}, so keep moving digits.`
        : `Check x > rev: ${x} > ${rev} is false, so the right half is reached.` })
    if (!continues) break

    const digit = x % 10
    const nextRev = rev * 10 + digit
    emit({ phase: 'build', activeLine: 6, digit, nextRev,
      why: `Digit ${digit} is the last digit of x, so appending it to rev makes rev ${nextRev}.`,
      message: `Append digit ${digit}: rev = ${rev} × 10 + ${digit} = ${nextRev}.` })
    rev = nextRev

    x = Math.trunc(x / 10)
    iteration += 1
    emit({ phase: 'advance', activeLine: 7, digit,
      why: `Digit ${digit} has been moved out, so x now holds ${x} and the next check uses that shorter value.`,
      message: `Drop digit ${digit} from x. Now x = ${x} and rev = ${rev}.` })
  }

  const evenMatch = x === rev
  const oddMatch = x === Math.trunc(rev / 10)
  const result = evenMatch || oddMatch
  emit({ phase: 'compare', activeLine: 8, evenMatch, oddMatch, answer: result,
    why: `x is ${x} and rev is ${rev}: ${evenMatch ? 'they are equal, so the digit count is even.' : oddMatch ? 'they match once the middle digit is dropped, so the count is odd.' : 'neither test matches, so the digits differ.'}`,
    compare: { left: { label: 'x', value: x }, right: { label: 'rev', value: rev }, op: '=', verdict: evenMatch ? 'Equal, so an even-length palindrome.' : oddMatch ? 'Equal after dropping the middle digit, so an odd-length palindrome.' : 'Not equal either way, so not a palindrome.' },
    message: `Compare: x = ${x}, rev = ${rev}, rev div 10 = ${Math.trunc(rev / 10)}. Result ${result}.` })
  emit({ phase: 'done', activeLine: 8, evenMatch, oddMatch, answer: result, why: `${original} ${result ? 'reads the same both ways' : 'does not read the same both ways'}, so the verdict is ${result}.`, message: `Return ${result}.` })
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
