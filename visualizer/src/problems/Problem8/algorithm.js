export const INT_MIN = -(2 ** 31)
export const INT_MAX = 2 ** 31 - 1

export const ATOI_PATTERNS = ['whitespace', 'sign', 'digit', 'stop', 'clamp_min', 'clamp_max', 'final']

// Map which code line corresponds to which pattern
export const LINE_PATTERN_MAP = {
  3: 'whitespace', // i = 0
  4: 'whitespace', // n = len(s)
  5: 'whitespace', // while i < n and s[i] == " ":
  6: 'whitespace', // i += 1
  8: 'sign',       // sign = 1
  9: 'sign',       // if i < n and s[i] in "+-":
  10: 'sign',      // sign = -1 if s[i] == "-" else 1
  11: 'sign',      // i += 1
  13: 'digit',     // result = 0
  14: 'digit',     // while i < n and "0" <= s[i] <= "9":
  15: 'digit',     // result = result * 10 + int(s[i])
  16: 'digit',     // i += 1
  18: 'stop',      // result *= sign
  19: 'clamp_min', // if result < -2**31:
  20: 'clamp_min', // return -2**31
  21: 'clamp_max', // if result > 2**31 - 1:
  22: 'clamp_max', // return 2**31 - 1
  23: 'final',     // return result
}

export const SOLUTION_CODE = [
  { line: 1, text: 'class Solution(object):' },
  { line: 2, text: '    def myAtoi(self, s):' },
  { line: 3, text: '        i = 0' },
  { line: 4, text: '        n = len(s)' },
  { line: 5, text: '        while i < n and s[i] == " ":' },
  { line: 6, text: '            i += 1' },
  { line: 7, text: '' },
  { line: 8, text: '        sign = 1' },
  { line: 9, text: '        if i < n and s[i] in "+-":' },
  { line: 10, text: '            sign = -1 if s[i] == "-" else 1' },
  { line: 11, text: '            i += 1' },
  { line: 12, text: '' },
  { line: 13, text: '        result = 0' },
  { line: 14, text: '        while i < n and "0" <= s[i] <= "9":' },
  { line: 15, text: '            result = result * 10 + int(s[i])' },
  { line: 16, text: '            i += 1' },
  { line: 17, text: '' },
  { line: 18, text: '        result *= sign' },
  { line: 19, text: '        if result < -2**31:' },
  { line: 20, text: '            return -2**31' },
  { line: 21, text: '        if result > 2**31 - 1:' },
  { line: 22, text: '            return 2**31 - 1' },
  { line: 23, text: '        return result' },
]

export function isDigit(char) {
  return char >= '0' && char <= '9'
}

function clampResult(value) {
  if (value < INT_MIN) return INT_MIN
  if (value > INT_MAX) return INT_MAX
  return value
}

function getCodeHighlight(step) {
  if (!step) return { activeLine: 5, relatedLines: [3, 4, 5, 6] }

  if (step.phase === 'whitespace') return { activeLine: 6, relatedLines: [5, 6] }
  if (step.phase === 'sign') return { activeLine: 10, relatedLines: [8, 9, 10, 11] }
  if (step.phase === 'digit') return { activeLine: 15, relatedLines: [13, 14, 15, 16] }
  if (step.phase === 'stop') return { activeLine: 18, relatedLines: [18, 23] }
  if (step.phase === 'clamp-min') return { activeLine: 20, relatedLines: [18, 19, 20] }
  if (step.phase === 'clamp-max') return { activeLine: 22, relatedLines: [18, 21, 22] }

  return { activeLine: 23, relatedLines: [18, 23] }
}

// Each comparison checks two values the code really uses; null when a frame compares nothing.
function compareFor(base) {
  const signed = BigInt(base.unsignedValue) * BigInt(base.sign)
  if (base.phase === 'whitespace') return { left: { label: 'Current character', value: base.currentChar }, right: { label: 'Space', value: ' ' }, op: '===', verdict: 'It is a space, so skip it.' }
  if (base.phase === 'sign') return { left: { label: 'Current character', value: base.currentChar }, right: { label: 'Sign characters', value: '+ or -' }, op: 'in', verdict: 'It is a sign, so record it and move on.' }
  if (base.phase === 'digit') return { left: { label: 'Current character', value: base.currentChar }, right: { label: 'Digit range', value: '0 to 9' }, op: 'in', verdict: 'It is a digit, so add it to the number.' }
  if (base.phase === 'clamp-min') return { left: { label: 'Signed value', value: signed.toString() }, right: { label: 'INT_MIN', value: String(INT_MIN) }, op: '<', verdict: 'Too small, so use INT_MIN.' }
  if (base.phase === 'clamp-max') return { left: { label: 'Signed value', value: signed.toString() }, right: { label: 'INT_MAX', value: String(INT_MAX) }, op: '>', verdict: 'Too large, so use INT_MAX.' }
  if (base.phase === 'final') {
    const same = BigInt(base.result) === signed
    return { left: { label: 'Signed value', value: signed.toString() }, right: { label: 'Returned value', value: String(base.result) }, op: '===', verdict: same ? 'Nothing was clamped.' : 'The value was clamped.' }
  }
  return null
}

// Each reason is built from this frame's own values (index, character, sign, digits, clamp bound).
function whyFor(base) {
  const signed = BigInt(base.unsignedValue) * BigInt(base.sign)
  if (base.phase === 'whitespace') return `Index ${base.index} holds a space, so it is skipped and parsing moves to index ${base.index + 1}.`
  if (base.phase === 'sign') return `Index ${base.index} holds '${base.currentChar}', so the sign becomes ${base.sign === -1 ? 'negative' : 'positive'} and parsing moves past it.`
  if (base.phase === 'digit') return `Digit '${base.currentChar}' extends the number to ${base.unsignedValue}, so the next character can be read.`
  if (base.phase === 'stop') return base.currentChar == null ? `The index reached the end of the string at ${base.index}, so no more characters are read.` : `Index ${base.index} holds '${base.currentChar}', which is not a digit, so parsing stops.`
  if (base.phase === 'clamp-min') return `The signed value ${signed} is below INT_MIN ${INT_MIN}, so the result is limited to ${INT_MIN}.`
  if (base.phase === 'clamp-max') return `The signed value ${signed} is above INT_MAX ${INT_MAX}, so the result is limited to ${INT_MAX}.`
  return `The returned value is ${base.result}, the signed value ${signed} limited to the 32-bit range.`
}

function makeStep(base) {
  const code = getCodeHighlight(base)
  return { ...base, activeLine: code.activeLine, relatedLines: code.relatedLines, why: whyFor(base), compare: compareFor(base) }
}

export function generateAtoiSteps(input) {
  const steps = []
  const n = input.length
  let index = 0
  let sign = 1
  let unsignedValue = 0n
  let digits = ''

  while (index < n && input[index] === ' ') {
    steps.push(makeStep({
      phase: 'whitespace',
      index,
      currentChar: input[index],
      sign,
      unsignedValue: unsignedValue.toString(),
      digits,
      result: 0,
      description: `Ignore whitespace at index ${index}.`,
      stopReason: null,
      clamped: null,
    }))
    index += 1
  }

  if (index < n && (input[index] === '+' || input[index] === '-')) {
    sign = input[index] === '-' ? -1 : 1
    steps.push(makeStep({
      phase: 'sign',
      index,
      currentChar: input[index],
      sign,
      unsignedValue: unsignedValue.toString(),
      digits,
      result: 0,
      description: `Read '${input[index]}' and set sign to ${sign === -1 ? 'negative' : 'positive'}.`,
      stopReason: null,
      clamped: null,
    }))
    index += 1
  }

  while (index < n && isDigit(input[index])) {
    digits += input[index]
    unsignedValue = unsignedValue * 10n + BigInt(input[index])
    steps.push(makeStep({
      phase: 'digit',
      index,
      currentChar: input[index],
      sign,
      unsignedValue: unsignedValue.toString(),
      digits,
      result: unsignedValue.toString(),
      description: `Read digit '${input[index]}' and extend the number to ${unsignedValue}.`,
      stopReason: null,
      clamped: null,
    }))
    index += 1
  }

  let signedResult = digits ? unsignedValue * BigInt(sign) : 0n
  let stopReason

  if (!digits) {
    stopReason = index < n ? `Parsing stops at '${input[index]}' because no digits were read.` : 'No digits were found, so the result stays 0.'
  } else if (index < n) {
    stopReason = `Parsing stops at '${input[index]}' because it is not a digit.`
  } else {
    stopReason = 'Reached the end of the string after reading digits.'
  }

  steps.push(makeStep({
    phase: 'stop',
    index,
    currentChar: index < n ? input[index] : null,
    sign,
    unsignedValue: unsignedValue.toString(),
    digits,
    result: signedResult.toString(),
    description: stopReason,
    stopReason,
    clamped: null,
  }))

  if (signedResult < INT_MIN) {
    steps.push(makeStep({
      phase: 'clamp-min',
      index,
      currentChar: null,
      sign,
      unsignedValue: unsignedValue.toString(),
      digits,
      result: INT_MIN,
      description: `Value is below ${INT_MIN}, so clamp to INT_MIN.`,
      stopReason,
      clamped: 'min',
    }))
  } else if (signedResult > INT_MAX) {
    steps.push(makeStep({
      phase: 'clamp-max',
      index,
      currentChar: null,
      sign,
      unsignedValue: unsignedValue.toString(),
      digits,
      result: INT_MAX,
      description: `Value is above ${INT_MAX}, so clamp to INT_MAX.`,
      stopReason,
      clamped: 'max',
    }))
  }

  const finalResult = Number(clampResult(signedResult))
  steps.push(makeStep({
    phase: 'final',
    index,
    currentChar: null,
    sign,
    unsignedValue: unsignedValue.toString(),
    digits,
    result: finalResult,
    description: `Return ${finalResult}.`,
    stopReason,
    clamped: BigInt(finalResult) !== signedResult ? (finalResult === INT_MIN ? 'min' : 'max') : null,
  }))

  return steps
}


// ---- String to Integer (atoi) (statement-sourced; see scratch statements/8.md) ----
export function parseInput(text) {
  let s = text
  if (s && typeof s === 'object' && !Array.isArray(s)) s = s.s ?? s.value ?? s.input
  if (typeof s !== 'string') throw new Error('Input must be a string, for example "   -42".')
  // Accept a JSON-quoted string as well as raw text.
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) {
    try { const quoted = JSON.parse(s); if (typeof quoted === 'string') s = quoted } catch { /* keep the raw text */ }
  }
  if (s.length > 200) throw new Error('Use a string of at most 200 characters.')
  if (!/^[A-Za-z0-9 .+-]*$/.test(s)) throw new Error('Use only letters, digits, spaces, dots, plus and minus signs.')
  return s
}

// The step generator owns the parser state (index, digits, sign); each frame is mapped to the pseudocode line that performs it.
export function buildTrace(s) {
  const lineFor = {
    whitespace: L('skip spaces at position i'),
    sign: L('set sign from that character and move past it'),
    digit: L('result becomes result times 10 plus that digit'),
    stop: L('apply the sign'),
    'clamp-min': L('clamp result to the 32-bit signed range'),
    'clamp-max': L('clamp result to the 32-bit signed range'),
    final: L('return result'),
  }
  const frames = generateAtoiSteps(s).map(step => ({
    ...step,
    activeLine: lineFor[step.phase] ?? L('return result'),
    message: step.description,
    explanation: step.description,
  }))
  return { input: s, result: frames[frames.length - 1].result, frames }
}

export const code = `string to integer (s):
  set index i to 0
  skip spaces at position i
  set sign to positive
  if the next character is plus or minus then
    set sign from that character and move past it
  set result to 0
  while the character at i is a digit:
    result becomes result times 10 plus that digit
    move i forward
  apply the sign to result
  clamp result to the 32-bit signed range
  return result`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def my_atoi(s):
    i = 0
    n = len(s)
    while i < n and s[i] == " ":
        i += 1
    sign = 1
    if i < n and s[i] in "+-":
        sign = -1 if s[i] == "-" else 1
        i += 1
    result = 0
    while i < n and "0" <= s[i] <= "9":
        result = result * 10 + int(s[i])
        i += 1
    result *= sign
    if result < -2**31:
        return -2**31
    if result > 2**31 - 1:
        return 2**31 - 1
    return result
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 2,
  3: 4,
  4: 6,
  5: 7,
  6: 8,
  7: 10,
  8: 11,
  9: 12,
  10: 13,
  11: 14,
  12: 15,
  13: 19,
}
