// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses prefix values over the digit string so any range can be combined in constant time.

const SIMILAR = [
  { number: 3754, title: 'Concatenate Non-Zero Digits and Multiply by Sum I', relation: 'variation_of', pattern: 'the same digit filter, with prefix data for many queries' },
  { number: 303, title: 'Range Sum Query - Immutable', relation: 'similar_to', pattern: 'prefix array so each range query is answered in constant time' },
];

const CODE = `MOD = 10**9 + 7

def build_prefix(digits):
    # value[i] = concatenated non-zero digits up to i, modulo MOD
    # total[i] = their digit sum, and count[i] = how many are kept
    value, total, count = [0], [0], [0]
    for ch in digits:
        v, t, c = value[-1], total[-1], count[-1]
        if ch != "0":
            v = (v * 10 + int(ch)) % MOD
            t += int(ch)
            c += 1
        value.append(v)
        total.append(t)
        count.append(c)
    return value, total, count
`;

export const template = {
  category: 'Prefix Sums',
  pattern: 'Prefix data for range queries',
  templateName: 'prefix-digit-queries',
  title: 'Concatenate non-zero digits in a range, with prefix data',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query form', text: 'A range query combines prefix values with a power of 10 for the kept digit count.' },
    { name: 'Modulus', text: 'Keep the concatenation modulo the required prime at every step.' },
  ],
  patterns: [
    { name: 'Prefix arrays', text: 'Each query becomes a constant-time combination of two prefix entries.' },
    { name: 'Modular update', text: 'Take the modulus after each multiply and add so numbers stay small.' },
  ],
};
