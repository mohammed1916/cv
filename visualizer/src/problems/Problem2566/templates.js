// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a try-each-replacement scan: try every digit mapping once and keep the best and worst results.

const SIMILAR = [
  { number: 1432, title: 'Max Difference You Can Get From Changing an Integer', relation: 'variation_of', pattern: 'replace one digit value everywhere and compare the two extremes' },
  { number: 2255, title: 'Count Prefixes of a Given String', relation: 'similar_to', pattern: 'scan a digit string and test each candidate' },
];

const CODE = `def maxDiff(num):
    s = str(num)
    best = worst = num
    for d in s:
        # maximum: turn the first non-nine digit into nine
        hi = int(s.replace(d, "9"))
        best = max(best, hi)
        # minimum: turn the first digit that is not the leading one into zero
        lo_digit = "1" if s[0] == d else "0"
        lo = int(s.replace(d, lo_digit))
        worst = min(worst, lo)
    return best - worst
`;

export const template = {
  category: 'Greedy',
  pattern: 'Best and worst single replacement',
  templateName: 'digit-replace-extremes',
  title: 'Maximum difference by remapping a digit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Replacement rule', text: 'Change which digit is allowed as the target for the maximum or minimum.' },
    { name: 'Leading digit', text: 'Keep the leading digit non-zero in the minimum case.' },
  ],
  patterns: [
    { name: 'Two candidates', text: 'Only the best and worst single replacements matter, so compare those two.' },
    { name: 'Replace all copies', text: 'A remapping changes every copy of the chosen digit at once.' },
  ],
};
