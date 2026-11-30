// Divide Two Integers without multiplication, division or modulo.
// Each step doubles a chunk of the divisor while it still fits, subtracts the largest such chunk,
// and adds the matching number of divisor copies to the quotient.

export const phases = [
  { id: 'init', label: 'Signs and magnitudes', description: 'Decide the sign of the result and work with absolute values.' },
  { id: 'check', label: 'Does a divisor fit?', description: 'Compare the remaining magnitude with the divisor or its next doubling.' },
  { id: 'build', label: 'Double the chunk', description: 'Shift the chunk and its copy count left while the doubled chunk still fits.' },
  { id: 'subtract', label: 'Subtract chunk', description: 'Remove the largest fitting chunk from the remaining magnitude.' },
  { id: 'add', label: 'Add copies', description: 'Add the chunk’s copy count to the quotient.' },
  { id: 'done', label: 'Return', description: 'Apply the sign, clamp to the 32-bit range, and return the quotient.' },
]

const INT_MAX = 2147483647
const INT_MIN = -2147483648

// Official constraints: both values are signed 32-bit integers and the divisor is non-zero.
export function parseInput(text) {
  let obj = text
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { throw new Error('Use a JSON object such as {"dividend":10,"divisor":3}.') }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) throw new Error('Use an object with dividend and divisor.')
  const dividend = typeof obj.dividend === 'string' ? Number(obj.dividend.trim()) : obj.dividend
  const divisor = typeof obj.divisor === 'string' ? Number(obj.divisor.trim()) : obj.divisor
  if (!Number.isInteger(dividend) || dividend < INT_MIN || dividend > INT_MAX) throw new Error('Dividend must be a 32-bit signed integer.')
  if (!Number.isInteger(divisor) || divisor < INT_MIN || divisor > INT_MAX) throw new Error('Divisor must be a 32-bit signed integer.')
  if (divisor === 0) throw new Error('Divisor must not be zero.')
  return { dividend, divisor }
}

// Frames are built from the chunk story. `legacy` line numbers are internal; each frame's
// activeLine is the pseudocode line below.
const LEGACY_PHASE = { 2: 'check', 3: 'done', 4: 'init', 5: 'init', 6: 'init', 7: 'check', 8: 'init', 9: 'check', 10: 'build', 11: 'build', 12: 'subtract', 13: 'add', 14: 'done' }
const PSEUDO_LINE_FOR_LEGACY = { 2: 2, 3: 2, 4: 3, 5: 4, 6: 4, 7: 5, 8: 6, 9: 6, 10: 6, 11: 6, 12: 7, 13: 7, 14: 8 }

export function buildTrace(input) {
  const parsed = parseInput(input)
  const { dividend, divisor } = parsed
  const total = Math.abs(dividend), base = Math.abs(divisor)
  const negative = (dividend < 0) !== (divisor < 0)
  let remaining = total, quotient = 0, chunk = 0, count = 0, taken = [], result = null
  const frames = []
  // Each reason is computed when its frame is pushed, so it uses that frame's own values.
  const whyAt = legacyLine => ({
    2: 'Overflow is the only case where the answer cannot fit, so it is checked first.',
    3: `The one overflow case has a known answer: 2147483648 would be one more than INT_MAX, so the result is clamped to ${INT_MAX}.`,
    4: `Dividend and divisor have ${negative ? 'different' : 'the same'} signs, so the quotient is ${negative ? 'negative' : 'non-negative'}.`,
    6: `Working with magnitudes ${total} and ${base} lets us divide positive numbers and fix the sign at the end.`,
    7: `Only a full divisor can be taken off, so ${remaining} is compared with ${base}.`,
    8: `The smallest chunk is one copy of the divisor, so it starts at ${base}.`,
    9: `Doubling the chunk to ${chunk + chunk} tells us whether more copies of ${base} still fit in ${remaining}.`,
    10: `The doubled chunk fit, so the chunk moves to ${chunk} and represents more copies.`,
    11: `The copy count doubles with the chunk: ${count} copies of ${base} make ${chunk}.`,
    12: `The largest fitting chunk of ${chunk} is removed from ${remaining + chunk} to leave ${remaining}.`,
    13: `The chunk stands for ${count} copies of the divisor, so the quotient grows by ${count}.`,
    14: `Only ${remaining} is left, which is smaller than ${base}, so the quotient is final.`,
  }[legacyLine])
  const compareAt = legacyLine => {
    if (legacyLine === 7) return { left: { label: 'Remaining', value: remaining }, right: { label: 'Divisor', value: base }, op: '>=', verdict: remaining >= base ? 'A divisor fits, so keep going.' : 'No full divisor fits, so stop.' }
    if (legacyLine === 9) return { left: { label: 'Doubled chunk', value: chunk + chunk }, right: { label: 'Remaining', value: remaining }, op: '<=', verdict: chunk + chunk <= remaining ? 'It fits, so double again.' : 'It does not fit, so take this chunk.' }
    return null
  }
  const push = (legacyLine, message) => frames.push({
    phase: LEGACY_PHASE[legacyLine], activeLine: PSEUDO_LINE_FOR_LEGACY[legacyLine], legacyLine,
    message, explanation: message, why: whyAt(legacyLine), compare: compareAt(legacyLine),
    remaining, quotient, chunk, count, taken: [...taken], result, negative, base, total,
  })

  push(2, 'Check the one overflow case before taking absolute values.')
  if (dividend === INT_MIN && divisor === -1) {
    result = INT_MAX
    push(3, 'Positive 2147483648 exceeds INT_MAX. Return 2147483647.')
    return { input: parsed, total, base, result, frames }
  }
  push(4, negative ? 'Signs differ: the quotient will be negated at the end.' : 'Signs match: the quotient is non-negative.')
  push(6, `Start with magnitude ${total}, divisor magnitude ${base}, and quotient 0.`)
  push(7, `${remaining} >= ${base}? ${remaining >= base ? 'Yes: find a chunk.' : 'No: no full divisor fits.'}`)
  while (remaining >= base) {
    chunk = base; count = 1
    push(8, `Start a chunk of ${chunk}, representing 1 copy of the divisor.`)
    push(9, `Can the doubled chunk ${chunk + chunk} fit in ${remaining}?`)
    while (chunk + chunk <= remaining) {
      chunk += chunk
      push(10, `Shift the chunk left: it becomes ${chunk}.`)
      count += count
      push(11, `Shift the count left: ${count} copies of ${base} make ${chunk}.`)
      push(9, `Can the doubled chunk ${chunk + chunk} fit in ${remaining}?`)
    }
    const before = remaining
    remaining -= chunk
    taken = [...taken, { chunk, count }]
    push(12, `Take the largest fitting chunk: ${before} - ${chunk} = ${remaining}.`)
    quotient += count
    push(13, `Add ${count} to the quotient: now ${quotient}.`)
    push(7, `${remaining} >= ${base}? ${remaining >= base ? 'Yes: find another chunk.' : 'No: division is complete.'}`)
  }
  result = quotient === 0 ? 0 : negative ? -quotient : quotient
  push(14, `Return ${result}. The leftover ${remaining} is smaller than ${base}, so the quotient is truncated toward zero.`)
  return { input: parsed, total, base, result, frames }
}

// Legacy story builder kept for the narrative tests. buildTrace is the shared-workspace entry point.
export function buildDivision(values) {
  const input = {};
  for (const key of ['dividend', 'divisor']) {
    const raw = String(values[key]).trim(), value = Number(raw);
    if (!/^[+-]?\d+$/.test(raw) || !Number.isInteger(value) || value < -2147483648 || value > 2147483647) throw new Error(`${key} must be a signed 32-bit integer.`);
    input[key] = value;
  }
  if (input.divisor === 0) throw new Error('Divisor cannot be zero.');
  const { dividend, divisor } = input;
  const total = Math.abs(dividend), base = Math.abs(divisor);
  const negative = (dividend < 0) !== (divisor < 0);
  let remaining = total, quotient = 0, chunk = 0, count = 0, taken = [], result = null;
  const frames = [];
  const push = (activeLine, message) => frames.push({ activeLine, phase: LEGACY_PHASE[activeLine], message,
    remaining, quotient, chunk, count, taken: [...taken], result, negative });
  push(2, 'Check the one overflow case before taking absolute values.');
  if (dividend === -2147483648 && divisor === -1) {
    result = 2147483647;
    push(3, 'Positive 2147483648 exceeds INT_MAX. Return 2147483647.');
    return { input, total, base, frames };
  }
  push(4, negative ? 'Signs differ: negate the quotient at the end.' : 'Signs match: the quotient is non-negative.');
  push(6, `Start with magnitude ${total}, divisor magnitude ${base}, and quotient 0.`);
  push(7, `${remaining} >= ${base}? ${remaining >= base ? 'Yes: find a chunk.' : 'No: no full divisor fits.'}`);
  while (remaining >= base) {
    chunk = base; count = 1;
    push(8, `Start a chunk of ${chunk}, representing 1 divisor.`);
    push(9, `Can the doubled chunk ${chunk + chunk} fit in ${remaining}?`);
    while (chunk + chunk <= remaining) {
      chunk += chunk;
      push(10, `Shift the chunk left: it becomes ${chunk}. Next double its divisor count.`);
      count += count;
      push(11, `Shift the count left: ${count} copies of ${base} make ${chunk}.`);
      push(9, `Can the doubled chunk ${chunk + chunk} fit in ${remaining}?`);
    }
    const before = remaining;
    remaining -= chunk;
    taken = [...taken, { chunk, count }];
    push(12, `Take the largest fitting chunk: ${before} - ${chunk} = ${remaining}.`);
    quotient += count;
    push(13, `Add ${count} to the quotient: now ${quotient}.`);
    push(7, `${remaining} >= ${base}? ${remaining >= base ? 'Yes: find another chunk.' : 'No: division is complete.'}`);
  }
  result = quotient === 0 ? 0 : negative ? -quotient : quotient;
  push(14, `Return ${result}. Leftover magnitude ${remaining} is smaller than ${base}; truncate toward zero.`);
  return { input, total, base, frames };
}

export const code = [
  'divide(dividend, divisor) without multiplication, division or modulo:',
  '  if the one overflow case occurs then return the 32-bit maximum',
  '  negative ← exactly one of the inputs is below zero',
  '  a ← |dividend|, b ← |divisor|, quotient ← 0',
  '  while a ≥ b:',
  '    chunk ← b, count ← 1; double both while chunk + chunk ≤ a',
  '    a ← a − chunk, quotient ← quotient + count',
  '  return −quotient when negative, otherwise quotient',
]

export const python = `def divide(dividend, divisor):
    if dividend == -2147483648 and divisor == -1:
        return 2147483647
    negative = (dividend < 0) != (divisor < 0)
    a, b = abs(dividend), abs(divisor)
    quotient = 0
    while a >= b:
        chunk, count = b, 1
        while chunk + chunk <= a:
            chunk += chunk
            count += count
        a -= chunk
        quotient += count
    return -quotient if negative else quotient`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 8, 7: 12, 8: 14 }
