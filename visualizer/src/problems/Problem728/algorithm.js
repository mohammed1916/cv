export function parseInput(text) {
  const data = JSON.parse(text)
  const { left, right } = data ?? {}
  if (!Number.isInteger(left) || !Number.isInteger(right) || left < 1 || right > 10000 || left > right) throw new Error('left and right must be integers with 1 ≤ left ≤ right ≤ 10,000.')
  return { left, right }
}

const JS_LINES = [
  'function selfDividingNumbers(left, right) {',
  '  const result = []',
  '  for (let n = left; n <= right; n++) {',
  '    let rest = n, ok = true',
  '    while (rest > 0 && ok) { // check each digit of n',
  '      const digit = rest % 10',
  '      if (digit === 0 || n % digit !== 0) ok = false // a zero digit or a non-divisor disqualifies n',
  '      rest = Math.floor(rest / 10)',
  '    }',
  '    if (ok) result.push(n)',
  '  }',
  '  return result',
  '}',
]
const PY_LINES = [
  'def self_dividing_numbers(left, right):',
  '    result = []',
  '    for n in range(left, right + 1):',
  '        rest, ok = n, True',
  '        while rest > 0 and ok:',
  '            digit = rest % 10',
  '            if digit == 0 or n % digit != 0:',
  '                ok = False',
  '            rest //= 10',
  '        if ok:',
  '            result.append(n)',
  '    return result',
]
const L = s => JS_LINES.findIndex(t => t.includes(s)) + 1
const P = s => PY_LINES.findIndex(t => t.includes(s)) + 1

export const code = JS_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = PY_LINES.join('\n')

// Each number is tested digit by digit: every digit must be non-zero and must divide the whole number.
export function buildTrace({ left, right }) {
  const result = []
  const frames = [{ phase: 'start', n: left, digits: [], ok: null, result: [], activeLine: L('const result = []'), pythonLine: P('result = []'), compare: null, why: `We test each number from ${left} to ${right}, one at a time, and repeat for each: check that every digit divides it. This stops after ${right}. The kept list starts empty.`, message: `Test every number from ${left} to ${right}.` }]
  for (let n = left; n <= right; n++) {
    const digits = []
    let rest = n, ok = true
    while (rest > 0 && ok) {
      const digit = rest % 10
      const divides = digit !== 0 && n % digit === 0
      digits.push({ digit, divides })
      if (!divides) ok = false
      rest = Math.floor(rest / 10)
    }
    if (ok) result.push(n)
    const failing = digits.find(d => !d.divides)
    // The digit that decided this number: the failing digit, or the leftmost digit when every digit passed.
    const decider = failing ?? digits[digits.length - 1]
    const compare = decider.digit === 0 ? null : { left: { label: `${n} mod ${decider.digit}`, value: n % decider.digit }, right: { label: 'Remainder for a divisor', value: 0 }, op: ok ? '=' : '≠', verdict: ok ? 'No remainder, so this digit divides n.' : 'A remainder means this digit does not divide n.' }
    const why = ok
      ? `Every digit of ${n} divides it with no remainder, so ${n} is kept.`
      : failing.digit === 0
        ? `${n} has a zero digit. Zero can never be a divisor, so ${n} is rejected at once and the digit check stops.`
        : `The digit ${failing.digit} does not divide ${n}, so ${n} is rejected and the remaining digits are not checked.`
    frames.push({ phase: ok ? 'keep' : 'reject', n, digits: [...digits].reverse(), ok, result: [...result], why, compare, activeLine: L(ok ? 'if (ok) result.push' : 'a zero digit or a non-divisor'), pythonLine: P(ok ? 'result.append(n)' : 'digit == 0'),
      message: ok ? `${n} is self-dividing: every digit divides it.` : failing.digit === 0 ? `${n} has a zero digit, so it is rejected.` : `${n} is not divisible by its digit ${failing.digit}, so it is rejected.` })
  }
  frames.push({ phase: 'done', n: right, digits: [], ok: null, result: [...result], compare: null, why: `The loop stops here because every number from ${left} to ${right} has been tested. The kept list holds ${result.length} number${result.length === 1 ? '' : 's'}.`, activeLine: L('return result'), pythonLine: P('return result'), message: `${result.length} self-dividing number${result.length === 1 ? '' : 's'} in the range.` })
  return { input: { left, right }, result, frames }
}
