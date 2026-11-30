// One left-to-right scan with four flags. Each character either satisfies the
// grammar at its position or ends the scan with false.
export const phases = [
  { id: 'init', label: 'Start', description: 'Clear the flags: no digit, dot or exponent seen yet.' },
  { id: 'digit', label: 'Digit', description: 'A digit counts toward the mantissa and satisfies a pending exponent.' },
  { id: 'sign', label: 'Sign', description: 'A sign is allowed only at the start or immediately after e or E.' },
  { id: 'dot', label: 'Dot', description: 'A number has at most one dot, and no dot may follow an exponent.' },
  { id: 'exp', label: 'Exponent', description: 'One exponent is allowed, and it needs at least one digit before it.' },
  { id: 'invalid', label: 'Reject', description: 'This character or position breaks the grammar, so the answer is false.' },
  { id: 'done', label: 'Verdict', description: 'Every character was accepted. Valid only if a digit was seen and the exponent (if any) has digits after it.' },
]

// Official constraints: 1 <= s.length <= 20, and s uses only letters, digits, '+', '-' and '.'.
export function parseInput(text) {
  const s = String(text ?? '')
  if (s.length < 1 || s.length > 20) throw new Error('The string must have between 1 and 20 characters.')
  if (!/^[A-Za-z0-9+.-]+$/.test(s)) throw new Error('Use only English letters, digits, "+", "-" and ".".')
  return s
}

export function buildTrace(s) {
  const chars = [...s]
  const frames = []
  const flags = { seenDigit: false, seenDot: false, seenExp: false, digitAfterExp: true }
  const push = fields => frames.push({
    chars: [...chars],
    flags: { ...flags },
    idx: -1,
    valid: true,
    done: false,
    result: null,
    ...fields,
  })

  push({ why: 'Every flag starts cleared, so the scan begins with no digit, dot or exponent.', compare: null, phase: 'init', activeLine: 2, message: `Start with all flags cleared. Scan "${s}" left to right.` })

  const reject = (i, line, reason, compare = null, why = `The character at index ${i} breaks the grammar here, so the scan cannot continue.`) => {
    push({ why, compare, phase: 'invalid', activeLine: line, idx: i, valid: false, message: reason })
    push({ why: 'A rejected string cannot become valid later, so the verdict is false.', compare: null, phase: 'done', activeLine: 15, idx: -1, valid: false, done: true, result: false,
      message: `Not a valid number: ${reason}` })
    return { input: s, result: false, frames }
  }

  for (let i = 0; i < chars.length; i++) {
    const c = chars[i]
    if (c >= '0' && c <= '9') {
      flags.seenDigit = true
      flags.digitAfterExp = true
      push({ why: `The digit '${c}' adds to the mantissa${flags.seenExp ? ' and gives the pending exponent its digit' : ''}.`, compare: null, phase: 'digit', activeLine: 5, idx: i,
        message: `'${c}' is a digit: seenDigit = true, and any exponent now has a digit after it.` })
    } else if (c === '+' || c === '-') {
      if (i > 0 && chars[i - 1] !== 'e' && chars[i - 1] !== 'E') {
        return reject(i, 7, `sign '${c}' at index ${i} is not at the start or right after e or E.`,
          { left: { label: 'previous character', value: `'${chars[i - 1]}'` }, right: { label: 'required', value: "'e' or 'E'" }, op: '≠', verdict: 'Not allowed here, so the scan rejects the string.' },
          `The sign '${c}' at index ${i} may only follow e or E, and the previous character is '${chars[i - 1]}'.`)
      }
      push({ why: 'A sign is valid only at the start or right after an exponent marker, so the previous character is compared.', compare: { left: { label: 'previous character', value: i > 0 ? `'${chars[i - 1]}'` : 'none' }, right: { label: 'required', value: "'e' or 'E'" }, op: i === 0 || chars[i - 1] === 'e' || chars[i - 1] === 'E' ? '=' : '≠', verdict: 'Allowed here, so the sign is accepted.' }, phase: 'sign', activeLine: 7, idx: i,
        message: `Sign '${c}' is allowed here (${i === 0 ? 'at the start' : 'right after e or E'}).` })
    } else if (c === '.') {
      if (flags.seenDot || flags.seenExp) {
        return reject(i, 9, flags.seenDot ? 'a second dot is not allowed.' : "a dot cannot come after an exponent.",
          flags.seenDot ? { left: { label: 'dots already seen', value: 1 }, right: { label: 'dots allowed', value: 1 }, op: '≥', verdict: 'The limit is reached, so the string is rejected.' } : null,
          flags.seenDot ? `This dot at index ${i} would be a second dot, and only one dot is allowed.` : `This dot at index ${i} comes after the exponent, which is not allowed.`)
      }
      flags.seenDot = true
      push({ why: 'Only one dot is allowed in the mantissa, so the dot count is compared with the limit.', compare: { left: { label: 'dots after this one', value: 1 }, right: { label: 'dots allowed', value: 1 }, op: '=', verdict: 'Within the single allowed dot, so it is accepted.' }, phase: 'dot', activeLine: 10, idx: i, message: "A first dot is allowed: seenDot = true." })
    } else if (c === 'e' || c === 'E') {
      if (flags.seenExp || !flags.seenDigit) {
        return reject(i, 12, flags.seenExp ? 'only one exponent is allowed.' : `'${c}' needs at least one digit before it.`,
          flags.seenExp
            ? { left: { label: 'exponents already seen', value: 1 }, right: { label: 'exponents allowed', value: 1 }, op: '≥', verdict: 'The limit is reached, so the string is rejected.' }
            : { left: { label: 'digits before this e', value: 0 }, right: { label: 'required', value: 1 }, op: '<', verdict: 'Too few digits, so the string is rejected.' },
          flags.seenExp ? `The second exponent marker '${c}' at index ${i} is not allowed.` : `The exponent marker '${c}' at index ${i} has no digit before it.`)
      }
      flags.seenExp = true
      flags.digitAfterExp = false
      push({ why: 'An exponent needs a digit before it, so seenDigit is checked.', compare: { left: { label: 'digit seen before e', value: flags.seenDigit ? 'yes' : 'no' }, right: { label: 'required', value: 'yes' }, op: '=', verdict: 'A digit came first, so the exponent may start.' }, phase: 'exp', activeLine: 13, idx: i,
        message: `'${c}' starts the exponent: it still needs at least one digit after it.` })
    } else {
      return reject(i, 14, `'${c}' is not a character a number may contain.`, null,
        `The character '${c}' at index ${i} is not a digit, sign, dot or exponent marker.`)
    }
  }

  const ok = flags.seenDigit && flags.digitAfterExp
  const message = ok
    ? `"${s}" is a valid number.`
    : !flags.seenDigit ? 'Not a valid number: no digit was seen.'
      : "Not a valid number: the exponent 'e' or 'E' has no digit after it."
  push({ why: 'Every character was accepted, so the result depends on whether digits were seen and follow any exponent.', compare: null, phase: 'done', activeLine: 15, idx: -1, valid: ok, done: true, result: ok, message })
  return { input: s, result: ok, frames }
}

export const code = [
  'FUNCTION isNumber(s)',
  '  seenDigit ← false; seenDot ← false; seenExp ← false; digitAfterExp ← true',
  '  FOR EACH character c AT index i IN s',
  '    IF c is a digit THEN',
  '      seenDigit ← true; digitAfterExp ← true',
  '    ELSE IF c is "+" or "-" THEN',
  '      IF i > 0 AND s[i-1] is not "e" or "E" THEN RETURN false',
  '    ELSE IF c is "." THEN',
  '      IF seenDot OR seenExp THEN RETURN false',
  '      seenDot ← true',
  '    ELSE IF c is "e" or "E" THEN',
  '      IF seenExp OR NOT seenDigit THEN RETURN false',
  '      seenExp ← true; digitAfterExp ← false',
  '    ELSE RETURN false',
  '  RETURN seenDigit AND digitAfterExp',
]

export const python = `def is_number(s: str) -> bool:
    seen_digit = seen_dot = seen_exp = False
    digit_after_exp = True
    for i, c in enumerate(s):
        if c in '0123456789':
            seen_digit = digit_after_exp = True
        elif c in '+-':
            if i > 0 and s[i - 1] not in 'eE':
                return False
        elif c == '.':
            if seen_dot or seen_exp:
                return False
            seen_dot = True
        elif c in 'eE':
            if seen_exp or not seen_digit:
                return False
            seen_exp = True
            digit_after_exp = False
        else:
            return False
    return seen_digit and digit_after_exp`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 10, 9: 12, 10: 13, 11: 14, 12: 15, 13: 17, 14: 20, 15: 21 }
