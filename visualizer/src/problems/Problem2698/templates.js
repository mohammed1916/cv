// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a backtracking split: try every way to cut the square's digits into parts summing to i.

const SIMILAR = [
  { number: 131, title: 'Palindrome Partitioning', relation: 'similar_to', pattern: 'backtrack over ways to cut a string' },
  { number: 306, title: 'Additive Number', relation: 'similar_to', pattern: 'split digits into parts and check a sum' },
];

const CODE = `def punishment_number(n):
    def can_split(digits, target):
        if not digits:
            return target == 0
        for cut in range(1, len(digits) + 1):
            part = int(digits[:cut])
            if part > target:
                break
            if can_split(digits[cut:], target - part):
                return True
        return False
    total = 0
    for i in range(1, n + 1):
        if can_split(str(i * i), i):
            total += i * i
    return total
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Split digits to a sum',
  templateName: 'digit-split-backtrack',
  title: 'Find the punishment number of an integer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target rule', text: 'Change the target that the parts must sum to.' },
    { name: 'Cut limit', text: 'Stop early when a part already exceeds the remaining target.' },
  ],
  patterns: [
    { name: 'Try each cut', text: 'Each prefix is a candidate part, and the rest is solved the same way.' },
    { name: 'Prune by bound', text: 'Stop cutting once a prefix is too large to help.' },
  ],
};
