// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 670, title: "Maximum Swap", relation: "similar_to", pattern: "one swap placed at the first beneficial spot" },
  { number: 1323, title: "Maximum 69 Number", relation: "similar_to", pattern: "single change at the first useful digit" },
];

export const template = {
  category: 'Greedy',
  pattern: 'Single swap at the first improvable spot',
  templateName: 'first-improvable-swap',
  title: 'Lexicographically smallest string after one swap',
  similarProblems: SIMILAR,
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
    { name: "First improvement", text: "Scan left to right; the first valid pair with a larger left digit is the best swap." },
    { name: "Same parity only", text: "Only adjacent digits with the same parity may swap." },
    { name: "No swap", text: "If no pair qualifies, return the original string." },
  ],
};
