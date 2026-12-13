// Shared verification for every problem: a fast solver is checked against a brute-force oracle
// on deterministic random inputs, and the template is checked against a fixed shape.

// Deterministic PRNG (mulberry32) so failures reproduce.
export function rng(seed = 1) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Returns a list of mismatches. Empty list means the solver agrees with the oracle on every generated input.
export function differentialCheck({ solve, oracle, gen, runs = 300, seed = 1 }) {
  const random = rng(seed)
  const mismatches = []
  for (let k = 0; k < runs; k++) {
    const input = gen(random)
    const expected = oracle(input)
    const actual = solve(input)
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      mismatches.push({ input, expected, actual })
      if (mismatches.length >= 5) break
    }
  }
  return mismatches
}

// Every template must have these fields, and similar problems must name a relation.
const TEMPLATE_FIELDS = ['category', 'pattern', 'templateName', 'title', 'code']
export function checkTemplateShape(template) {
  const problems = []
  for (const field of TEMPLATE_FIELDS) {
    if (typeof template?.[field] !== 'string' || !template[field].trim()) problems.push(`template.${field} missing`)
  }
  for (const item of template?.similarProblems ?? []) {
    if (!['variation_of', 'similar_to'].includes(item.relation)) problems.push(`similar problem ${item.number}: bad relation`)
  }
  return problems
}
