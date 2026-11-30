// Water and jug problem. Two jugs with capacities a and b; the allowed moves are fill, empty
// and pour. The target z is measurable when z <= a + b and z is a multiple of gcd(a, b). The
// reason: Bezout's identity gives integers i, j with a·i + b·j = gcd(a, b), so the jugs can
// hold any multiple of the gcd up to their total capacity (a known result; the test checks it
// against a state-space search).

export const phases = [
  { id: 'capacity', label: 'Capacity check', description: 'If the target exceeds a + b, it can never be held.' },
  { id: 'empty', label: 'Both jugs empty', description: 'With zero capacity in both jugs, only the target 0 is possible.' },
  { id: 'euclid-start', label: 'Start Euclid', description: 'Set x and y to the two capacities.' },
  { id: 'euclid-step', label: 'Euclid step', description: 'Replace (x, y) by (y, x mod y) until y is 0.' },
  { id: 'gcd', label: 'GCD found', description: 'The last non-zero x is gcd(a, b).' },
  { id: 'check', label: 'Divisibility', description: 'The target is measurable exactly when it is a multiple of the gcd.' },
  { id: 'done', label: 'Complete', description: 'Return the verdict.' },
]

// Input is JSON: {"a": n, "b": n, "z": n} with integer values. Capacities and target must be
// non-negative integers. Official bounds are not verified, so no extra limit is imposed.
export function parseInput(text) {
  let data
  try {
    data = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON like {"a": 3, "b": 5, "z": 4}.')
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Input must be a JSON object.')
  for (const key of ['a', 'b', 'z']) {
    if (!Number.isInteger(data[key]) || data[key] < 0) throw new Error(`${key} must be a non-negative integer.`)
  }
  return { a: data.a, b: data.b, z: data.z }
}

export function buildTrace({ a, b, z }) {
  const frames = []
  const snap = fields => frames.push({
    a, b, z,
    x: null, y: null, gcd: null, remainder: null, verdict: null,
    euclid: null,
    ...fields,
    euclid: fields.euclid ? fields.euclid.map(pair => ({ ...pair })) : null,
  })

  snap({ phase: 'capacity', activeLine: 2,
    why: `We do this step and repeat it, shrinking (x, y) with Euclid's rule, until the remainder is 0. First, the target ${z} cannot be held if it is larger than the total capacity ${a + b}.`,
    compare: { left: { label: 'Target z', value: z }, right: { label: 'a + b', value: a + b }, op: z > a + b ? '>' : '<=', verdict: z > a + b ? 'Too large, so it is impossible.' : 'Fits in total capacity, so keep checking.' },
    message: `Is z = ${z} greater than a + b = ${a + b}?` })
  if (z > a + b) {
    snap({ phase: 'capacity', activeLine: 3, verdict: false, why: `The function stops here because ${z} is larger than ${a + b}, the most water the two jugs can hold together.`, message: `${z} > ${a + b}: impossible. Return false.` })
    return { input: { a, b, z }, result: false, frames }
  }
  snap({ phase: 'empty', activeLine: 4, why: `Both capacities must be checked for zero. With a = ${a} and b = ${b}, we need to know whether any Euclid step is possible at all.`, message: `Are both capacities zero? a = ${a}, b = ${b}.` })
  if (a === 0 && b === 0) {
    snap({ phase: 'empty', activeLine: 5, verdict: z === 0, why: `The function stops here because both jugs have zero capacity, so only z = 0 can be left in them. Here z is ${z}.`, message: `Both jugs hold nothing, so the answer is z == 0: ${z === 0}.` })
    return { input: { a, b, z }, result: z === 0, frames }
  }

  let x = a
  let y = b
  const euclid = []
  snap({ phase: 'euclid-start', activeLine: 6, x, y, euclid: [], why: `Start the repeated step with x = ${x} and y = ${y}, the two jug capacities. Each round replaces them by (y, x mod y) until y reaches 0.`, message: `Set x = ${x}, y = ${y}.` })
  while (y !== 0) {
    const next = [y, x % y]
    euclid.push({ x, y, remainder: x % y })
    ;[x, y] = next
    snap({ phase: 'euclid-step', activeLine: 8, x, y, euclid, remainder: euclid.at(-1).remainder,
      why: `The remainder of ${euclid.at(-1).x} divided by ${euclid.at(-1).y} is ${euclid.at(-1).remainder}. The pair shrinks to (${x}, ${y}), and the step repeats while y is not 0.`,
      message: `Step: x mod y = ${euclid.at(-1).remainder}, so the pair becomes (${x}, ${y}).` })
  }
  const g = x
  snap({ phase: 'gcd', activeLine: 9, x, y, gcd: g, euclid,
    why: `The loop stops here because y is now 0. The last non-zero x, ${g}, is the greatest common divisor of ${a} and ${b}.`,
    message: `y is 0, so gcd(${a}, ${b}) = ${g}.` })

  const remainder = z % g
  const verdict = remainder === 0
  snap({ phase: 'check', activeLine: 10, x, y, gcd: g, euclid, remainder, verdict,
    why: `Water can only be measured in steps of ${g}, so the target ${z} must leave no remainder when divided by ${g}.`,
    compare: { left: { label: 'z mod gcd', value: remainder }, right: { label: 'Zero', value: 0 }, op: remainder === 0 ? '==' : '!=', verdict: remainder === 0 ? 'Zero, so z is a multiple of the gcd and is measurable.' : 'Not zero, so z cannot be measured.' },
    message: `z mod g = ${z} mod ${g} = ${remainder}. ${verdict ? 'Zero, so z is a multiple of the gcd and is measurable.' : 'Not zero, so z cannot be measured.'}` })
  snap({ phase: 'done', activeLine: 10, x, y, gcd: g, euclid, remainder, verdict, why: `The function stops here with the verdict from the divisibility check: ${verdict}.`, message: `Done. Return ${verdict}.` })
  return { input: { a, b, z }, result: verdict, frames }
}

export const code = [
  'FUNCTION canMeasureWater(a, b, z)',
  '  IF z > a + b THEN',
  '    RETURN false',
  '  IF a = 0 AND b = 0 THEN',
  '    RETURN z = 0',
  '  x ← a; y ← b',
  '  WHILE y ≠ 0',
  '    (x, y) ← (y, x mod y)',
  '  g ← x',
  '  RETURN z mod g = 0',
]

export const python = `def canMeasureWater(a, b, z):
    if z > a + b:
        return False
    if a == 0 and b == 0:
        return z == 0
    x, y = a, b
    while y:
        x, y = y, x % y
    g = x
    return z % g == 0`

// Pseudocode line -> Python line. The Python file has the same structure, one line per step.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 }
