// Long division: the integer part comes first, then digits until the remainder is 0 (the
// expansion terminates) or repeats (the first repeat marks where the cycle begins).

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the numerator and denominator.' },
  { id: 'sign', label: 'Sign', description: 'The result is negative when exactly one of the two inputs is negative.' },
  { id: 'integer', label: 'Integer part', description: 'Divide the absolute values to get the integer part.' },
  { id: 'dot', label: 'Start fraction', description: 'A zero remainder means the answer is already exact. Otherwise start the fraction after a dot.' },
  { id: 'record', label: 'Record remainder', description: 'Remember this remainder and the position of its next digit.' },
  { id: 'digit', label: 'Next digit', description: 'Multiply the remainder by 10 and divide again to get the next digit.' },
  { id: 'cycle', label: 'Cycle found', description: 'This remainder was seen before, so the digits from its first position repeat. Wrap them in parentheses.' },
  { id: 'done', label: 'Complete', description: 'Return the decimal string.' },
]

// Official constraints (verified against local-reference/leetcode/raw): 32-bit signed numerator and
// denominator, denominator != 0. Visual limit (not an official constraint): the trace view accepts
// |denominator| <= 1000, because every frame snapshots the remainder table.
export const VISUAL_DENOMINATOR_LIMIT = 1000

export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object such as {"numerator":1,"denominator":3}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object.')
  const { numerator, denominator } = data
  for (const [key, value] of [['numerator', numerator], ['denominator', denominator]]) {
    if (!Number.isInteger(value) || value < -(2 ** 31) || value > 2 ** 31 - 1) throw new Error(`${key} must be a 32-bit integer.`)
  }
  if (denominator === 0) throw new Error('denominator must not be 0.')
  if (Math.abs(denominator) > VISUAL_DENOMINATOR_LIMIT) {
    throw new Error(`Visual trace limit: this view traces |denominator| up to ${VISUAL_DENOMINATOR_LIMIT} (the official limit is larger).`)
  }
  return { numerator, denominator }
}

export function buildTrace({ numerator, denominator }) {
  const frames = []
  const seenList = []
  let text = ''
  let remainder = null
  const base = () => ({ numerator, denominator, text, remainder, seen: seenList.map(entry => ({ ...entry })), digit: null, cycleStart: null, result: null, why: '', compare: null })
  const push = fields => frames.push({ ...base(), ...fields })

  push({ phase: 'init', activeLine: 1, message: `Divide ${numerator} by ${denominator}.`, why: 'We divide, then repeat the next-digit step until the remainder is 0 or a remainder comes back. Here we read the numerator and denominator first.' })
  if (numerator === 0) {
    push({ phase: 'done', activeLine: 2, result: '0', message: 'The numerator is 0, so the answer is "0".', why: 'Zero divided by anything is zero, so the answer is returned at once.', compare: { left: { label: 'Numerator', value: numerator }, right: { label: 'Zero', value: 0 }, op: '===', verdict: 'Zero, so the answer is "0".' } })
    return { input: { numerator, denominator }, result: '0', frames }
  }

  const negative = (numerator < 0) !== (denominator < 0)
  push({ phase: 'sign', activeLine: 3, message: negative ? 'Exactly one input is negative: the result is negative.' : 'The result is not negative.', why: `Numerator ${numerator} and denominator ${denominator} are compared by sign: the result is negative only when exactly one of them is negative.`, compare: { left: { label: 'Numerator', value: numerator }, right: { label: 'Denominator', value: denominator }, op: 'signs differ', verdict: negative ? 'Different signs, so the result is negative.' : 'Same sign, so the result is not negative.' } })

  const num = Math.abs(numerator)
  const den = Math.abs(denominator)
  text = (negative ? '-' : '') + String(Math.floor(num / den))
  push({ phase: 'integer', activeLine: 5, message: `Integer part ${Math.floor(num / den)}, so far "${text}".`, why: `${num} divided by ${den} gives whole part ${Math.floor(num / den)}, and the remainder is what is left over.` })

  remainder = num % den
  if (remainder === 0) {
    push({ phase: 'done', activeLine: 7, result: text, message: `Remainder 0: the answer is exact, "${text}".`, why: 'No remainder is left, so the division is exact and needs no fraction digits.', compare: { left: { label: 'Remainder', value: 0 }, right: { label: 'Zero', value: 0 }, op: '===', verdict: 'Zero, so the answer is exact.' } })
    return { input: { numerator, denominator }, result: text, frames }
  }

  text += '.'
  push({ phase: 'dot', activeLine: 8, message: `Remainder ${remainder}: start the fraction after the dot.`, why: 'A nonzero remainder means the fraction has digits, so a dot is added.', compare: { left: { label: 'Remainder', value: remainder }, right: { label: 'Zero', value: 0 }, op: '!==', verdict: 'Nonzero, so the fraction continues.' } })

  while (remainder !== 0) {
    const repeatAt = seenList.find(entry => entry.remainder === remainder)
    if (repeatAt) {
      const cycleStart = repeatAt.position
      text = `${text.slice(0, cycleStart)}(${text.slice(cycleStart)})`
      push({ phase: 'cycle', activeLine: 12, remainder, cycleStart, message: `Remainder ${remainder} was seen before: wrap the repeating digits in parentheses.`, why: `The loop stops here because remainder ${remainder} was already seen at position ${cycleStart}, so the digits from that position repeat forever.`, compare: { left: { label: 'Remainder now', value: remainder }, right: { label: 'Seen at position', value: cycleStart }, op: 'seen before', verdict: `Remainder ${remainder} matches the earlier one, so wrap from position ${cycleStart}.` } })
      push({ phase: 'done', activeLine: 12, remainder, cycleStart, result: text, message: `Done: "${text}".`, why: `The repeating digits from position ${cycleStart} are wrapped in parentheses, so "${text}" is complete.` })
      return { input: { numerator, denominator }, result: text, frames }
    }
    const position = text.length
    seenList.push({ remainder, position })
    push({ phase: 'record', activeLine: 13, remainder, message: `Remainder ${remainder} is new: its next digit goes at position ${position}.`, why: `Remainder ${remainder} has not appeared before, so position ${position} is saved for it in case it comes back.` })
    remainder *= 10
    const digit = Math.floor(remainder / den)
    text += String(digit)
    remainder %= den
    push({ phase: 'digit', activeLine: 15, remainder, digit, message: `Multiply by 10: digit ${digit}, remainder ${remainder}.`, why: `Multiplying the old remainder by 10 and dividing by ${den} gives digit ${digit} and remainder ${remainder}.`, compare: { left: { label: 'Remainder', value: remainder }, right: { label: 'Divisor', value: den }, op: '<', verdict: 'The remainder is always below the divisor.' } })
  }
  push({ phase: 'done', activeLine: 17, result: text, message: `Remainder 0: the answer is "${text}".`, why: `The loop stops here because the remainder reached 0, so the expansion terminates at "${text}".`, compare: { left: { label: 'Remainder', value: 0 }, right: { label: 'Zero', value: 0 }, op: '===', verdict: 'Zero, so the loop ends.' } })
  return { input: { numerator, denominator }, result: text, frames }
}

export const code = [
  'FUNCTION fractionToDecimal(numerator, denominator)',
  '  IF numerator = 0 THEN RETURN "0"',
  '  negative ← (numerator < 0) XOR (denominator < 0)',
  '  num ← |numerator|, den ← |denominator|',
  '  result ← sign prefix + str(num DIV den)',
  '  remainder ← num MOD den',
  '  IF remainder = 0 THEN RETURN result',
  '  result ← result + "."',
  '  seen ← empty map from remainder to position',
  '  WHILE remainder ≠ 0',
  '    IF remainder IS IN seen THEN',
  '      insert "(" at seen[remainder], append ")", RETURN result',
  '    seen[remainder] ← length(result)',
  '    remainder ← remainder × 10',
  '    result ← result + str(remainder DIV den)',
  '    remainder ← remainder MOD den',
  '  RETURN result',
]

export const python = `def fraction_to_decimal(numerator, denominator):
    if numerator == 0:
        return "0"
    negative = (numerator < 0) != (denominator < 0)
    num, den = abs(numerator), abs(denominator)
    result = ("-" if negative else "") + str(num // den)
    remainder = num % den
    if remainder == 0:
        return result
    result += "."
    seen = {}
    while remainder != 0:
        if remainder in seen:
            pos = seen[remainder]
            return result[:pos] + "(" + result[pos:] + ")"
        seen[remainder] = len(result)
        remainder *= 10
        result += str(remainder // den)
        remainder %= den
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 11, 10: 12, 11: 13, 12: 15, 13: 16, 14: 17, 15: 18, 16: 19, 17: 20 }
