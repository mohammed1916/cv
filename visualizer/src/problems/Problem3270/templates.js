// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit-by-digit build: take each digit position from the inputs and combine the parts in order.

export const template = {
  category: 'Simulation',
  pattern: 'Combine digit groups in order',
  templateName: 'digit-group-combine',
  title: 'Find the key of the numbers',
  similarProblems: [
    { number: 7, title: 'Reverse Integer', relation: 'similar_to', pattern: 'peel off the last digit with divide and modulo' },
  ],
  code: `def key_of(a, b, c):
    def padded(x):
        return f"{x:04d}"
    # digit i of the key is the smallest of the three digits at position i
    out = []
    for i in range(4):
        digits = [int(padded(x)[i]) for x in (a, b, c)]
        out.append(str(min(digits)))
    return int("".join(out))
`,
  commonChanges: [
    { name: 'Digit count', text: 'Change the padding width; the per-position choice stays the same.' },
    { name: 'Combine rule', text: 'Pick the maximum or the sum per digit when the rule changes.' },
  ],
  patterns: [
    { name: 'Per position', text: 'Work position by position, so the answer is built one digit at a time.' },
  ],
};
