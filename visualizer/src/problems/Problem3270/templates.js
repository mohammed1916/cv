// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 415, title: "Add Strings", relation: "similar_to", pattern: "digit by digit combination of padded numbers" },
  { number: 67, title: "Add Binary", relation: "similar_to", pattern: "combine two numbers position by position" },
];

export const template = {
  category: 'Simulation',
  pattern: 'Combine digit groups in order',
  templateName: 'digit-group-combine',
  title: 'Find the key of the numbers',
  similarProblems: SIMILAR,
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
    { name: "Pad to four digits", text: "Left-pad each number with zeros so digits line up." },
    { name: "Minimum per place", text: "The key digit at each place is the smallest of the three digits there." },
  ],
};
