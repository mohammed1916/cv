// Next permutation of the decimal digits: find the rightmost ascent (pivot), swap it with the
// rightmost larger digit after it, then reverse the tail. A 32-bit overflow returns -1.

const INT_MAX = 2147483647

export const phases = [
  { id: 'convert', label: 'Digits', description: 'Write n as a list of decimal digits.' },
  { id: 'find_pivot', label: 'Find pivot', description: 'Scan from the right for the first digit smaller than its right neighbour.' },
  { id: 'find_successor', label: 'Find successor', description: 'Scan from the right for the smallest digit that is still larger than the pivot.' },
  { id: 'swap', label: 'Swap', description: 'Swap the pivot with its successor.' },
  { id: 'reverse', label: 'Reverse tail', description: 'Reverse the digits after the pivot so the tail is as small as possible.' },
  { id: 'result', label: 'Result', description: 'Return the new integer, or -1 when there is no larger permutation or it overflows 32 bits.' },
]

// Official constraint: 1 <= n <= 2^31 - 1.
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  if (!/^\d+$/.test(raw)) throw new Error('n must be a positive integer.')
  const n = Number(raw)
  if (n < 1 || n > INT_MAX) throw new Error('The problem allows 1 <= n <= 2^31 - 1.')
  return n
}

export function buildTrace(n) {
  const frames = []
  const digits = String(n).split('').map(Number)
  const last = digits.length - 1
  const push = fields => frames.push({ digits: [...digits], pivot: null, successor: null, result: undefined, why: null, compare: null, ...fields })

  push({ phase: 'convert', activeLine: 2, why: `We look for the next larger arrangement by scanning the digits of ${n} from the right, and we repeat each scan until we find the first place to change. The scan starts at the last pair of digits.`,
    message: `Digits of ${n}: ${digits.join(' ')}.` })

  let i = last - 1
  while (i >= 0) {
    const stop = digits[i] < digits[i + 1]
    push({ phase: 'find_pivot', activeLine: 4, pivot: i,
      why: stop
        ? `The loop stops here because digits[${i}] = ${digits[i]} is smaller than its right neighbour ${digits[i + 1]}. That ascent makes position ${i} the pivot.`
        : `We compare digits[${i}] = ${digits[i]} with its right neighbour ${digits[i + 1]}. The left digit is not smaller, so this pair cannot be the pivot and the scan moves one place left.`,
      compare: { left: { label: `digits[${i}]`, value: digits[i] }, right: { label: `digits[${i + 1}]`, value: digits[i + 1] }, op: stop ? '<' : '>=', verdict: stop ? 'Pivot found, so the search stops here.' : 'Keep scanning left.' },
      message: stop
        ? `digits[${i}] = ${digits[i]} < digits[${i + 1}] = ${digits[i + 1]}: this is the pivot.`
        : `digits[${i}] = ${digits[i]} >= digits[${i + 1}] = ${digits[i + 1]}: keep scanning left.` })
    if (stop) break
    i--
  }

  if (i < 0) {
    push({ phase: 'result', activeLine: 5, result: -1,
      why: 'The scan ran past the first digit without finding an ascent. The digits are already in descending order, so no larger arrangement exists and the loop stops with -1.',
      message: 'No ascent exists: n is already the largest arrangement of its digits. Return -1.' })
    return { input: n, result: -1, frames }
  }

  let j = last
  while (digits[j] <= digits[i]) {
    push({ phase: 'find_successor', activeLine: 7, pivot: i, successor: j,
      why: `The pivot is ${digits[i]}. Digit ${digits[j]} at position ${j} is not larger than it, so it cannot be the successor. We move one place left and try again.`,
      compare: { left: { label: `digits[${j}]`, value: digits[j] }, right: { label: 'pivot', value: digits[i] }, op: '<=', verdict: 'Not larger, so keep scanning left.' },
      message: `digits[${j}] = ${digits[j]} is not larger than the pivot ${digits[i]}: keep scanning left.` })
    j--
  }
  push({ phase: 'find_successor', activeLine: 7, pivot: i, successor: j,
    why: `Digit ${digits[j]} at position ${j} is larger than the pivot ${digits[i]}. Scanning from the right, this is the smallest such digit, so it becomes the successor and the search stops.`,
    compare: { left: { label: `digits[${j}]`, value: digits[j] }, right: { label: 'pivot', value: digits[i] }, op: '>', verdict: 'Larger than the pivot, so this is the successor.' },
    message: `digits[${j}] = ${digits[j]} is the smallest digit larger than the pivot ${digits[i]}.` })

  ;[digits[i], digits[j]] = [digits[j], digits[i]]
  push({ phase: 'swap', activeLine: 8, pivot: i, successor: j,
    why: `Swapping positions ${i} and ${j} raises the prefix just enough. The digit ${digits[i]} now sits at position ${i}, and the tail still holds the larger digits that must be rearranged.`,
    message: `Swap positions ${i} and ${j}: ${digits.join(' ')}.` })

  let lo = i + 1
  let hi = last
  while (lo < hi) {
    ;[digits[lo], digits[hi]] = [digits[hi], digits[lo]]
    lo++
    hi--
  }
  push({ phase: 'reverse', activeLine: 9, pivot: i, successor: j,
    why: `The tail after position ${i} is in descending order, so reversing it makes it ascending, which is the smallest arrangement of those digits.`,
    message: `Reverse positions ${i + 1} to ${last}: ${digits.join(' ')}.` })

  const value = Number(digits.join(''))
  push({ phase: 'result', activeLine: 10, pivot: i, successor: j,
    why: `The digits now form the next arrangement, so we read them back as one integer. This gives ${value}.`,
    message: `Assembled value: ${value}.` })
  if (value > INT_MAX) {
    push({ phase: 'result', activeLine: 11, pivot: i, successor: j, result: -1,
      why: `${value} is larger than 2^31 − 1 = ${INT_MAX}. The problem does not allow it, so the function stops here and returns -1.`,
      compare: { left: { label: 'Value', value }, right: { label: 'Limit', value: INT_MAX }, op: '>', verdict: 'Over the 32-bit limit, so return -1.' },
      message: `${value} exceeds 2^31 - 1, so return -1.` })
    return { input: n, result: -1, frames }
  }
  push({ phase: 'result', activeLine: 12, pivot: i, successor: j, result: value,
    why: `${value} is within the 32-bit limit, so it is the answer. The function returns it and the loop is finished.`,
    compare: { left: { label: 'Value', value }, right: { label: 'Limit', value: INT_MAX }, op: '<=', verdict: 'Within the limit, so return it.' },
    message: `Return ${value}.` })
  return { input: n, result: value, frames }
}

export const code = [
  'FUNCTION nextGreaterElement(n)',
  '  digits ← decimal digits of n',
  '  i ← length(digits) − 2',
  '  WHILE i ≥ 0 AND digits[i] ≥ digits[i+1]: i ← i − 1',
  '  IF i < 0 THEN RETURN −1',
  '  j ← length(digits) − 1',
  '  WHILE digits[j] ≤ digits[i]: j ← j − 1',
  '  SWAP digits[i] and digits[j]',
  '  REVERSE digits from i+1 to the end',
  '  result ← integer(digits)',
  '  IF result > 2^31 − 1 THEN RETURN −1',
  '  RETURN result',
]

export const python = `def nextGreaterElement(n):
    digits = list(str(n))
    i = len(digits) - 2
    while i >= 0 and digits[i] >= digits[i + 1]:
        i -= 1
    if i < 0:
        return -1
    j = len(digits) - 1
    while digits[j] <= digits[i]:
        j -= 1
    digits[i], digits[j] = digits[j], digits[i]
    digits[i + 1:] = reversed(digits[i + 1:])
    result = int("".join(digits))
    if result > 2**31 - 1:
        return -1
    return result`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 8, 7: 9, 8: 11, 9: 12, 10: 13, 11: 14, 12: 16 }
