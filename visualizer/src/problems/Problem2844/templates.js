// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a small DP over the target digits of the form 25, 50, 75, 00: take the cheapest removal for each ending.

const SIMILAR = [
  { number: 2384, title: 'Largest Palindromic Number', relation: 'similar_to', pattern: 'digit choices that end at a fixed pattern' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'look for a pair that completes a target' },
];

const CODE = `def min_operations_special(num):
    s = str(num)
    n = len(s)
    best = n                              # remove every digit
    if "0" in s:
        best = min(best, n - 1)           # keep a single zero
    for ending in ("00", "25", "50", "75"):
        a, b = ending
        pos_b = s.rfind(b)
        if pos_b == -1:
            continue
        pos_a = s.rfind(a, 0, pos_b)
        if pos_a == -1:
            continue
        best = min(best, (n - 1 - pos_b) + (pos_b - pos_a - 1))
    return best
`;

export const template = {
  category: 'Strings',
  pattern: 'Suffix endings',
  templateName: 'suffix-ending-scan',
  title: 'Minimum operations to make a special number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Allowed endings', text: 'Change the list of endings when the divisibility rule changes.' },
    { name: 'Single digit', text: 'Handle a single remaining zero as its own case.' },
  ],
  patterns: [
    { name: 'Fixed endings', text: 'A special number must end in one of a small set of pairs.' },
    { name: 'Cost by removals', text: 'Each candidate ending costs the digits removed around it.' },
  ],
};
