// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-swap scan: swap the first adjacent pair with the same parity that is out of order.

export const template = {
  category: 'Greedy',
  pattern: 'Single swap at the first improvable spot',
  templateName: 'first-improvable-swap',
  title: 'Lexicographically smallest string after one swap',
  similarProblems: [
    { number: 2531, title: 'Make Number of Distinct Characters Equal', relation: 'similar_to', pattern: 'a single swap changes only the positions involved' },
  ],
  code: `def smallest_after_swap(s):
    chars = list(s)
    for i in range(len(chars) - 1):
        # only neighbours with the same parity may swap
        if int(chars[i]) % 2 == int(chars[i + 1]) % 2 and chars[i] > chars[i + 1]:
            chars[i], chars[i + 1] = chars[i + 1], chars[i]
            break
    return "".join(chars)
`,
  commonChanges: [
    { name: 'Swap rule', text: 'Change the allowed pair test; the scan still stops at the first improving swap.' },
    { name: 'Swap count', text: 'With two or more swaps, keep scanning after each swap instead of stopping.' },
  ],
  patterns: [
    { name: 'First improvement', text: 'The earliest position that can improve decides the answer.' },
  ],
};
