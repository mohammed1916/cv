// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the nearest-palindrome greedy: for each number, find the closest palindrome and add the distance.

const SIMILAR = [
  { number: 906, title: 'Super Palindromes', relation: 'similar_to', pattern: 'enumerate palindromes in order' },
  { number: 866, title: 'Smallest Palindrome Sum', relation: 'similar_to', pattern: 'palindrome checks on digit strings' },
];

const CODE = `def min_operations_palindromic(nums):
    def is_palindrome(x):
        s = str(x)
        return s == s[::-1]
    total = 0
    for x in nums:
        d = 0
        while not is_palindrome(x + d) and not is_palindrome(x - d):
            d += 1
        total += d
    return total
`;

export const template = {
  category: 'Math',
  pattern: 'Nearest palindrome',
  templateName: 'nearest-palindrome-sum',
  title: 'Minimum operations to make every element palindromic',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target set', text: 'Change the set of allowed target values.' },
    { name: 'Cost', text: 'Change how the distance to a target is counted.' },
    { name: 'Range', text: 'Limit the search distance when values are large.' },
  ],
  patterns: [
    { name: 'Nearest target', text: 'Each value moves to the closest allowed target.' },
    { name: 'Expanding search', text: 'Try one step away at a time from the value.' },
    { name: 'Palindrome test', text: 'A number is a palindrome when it reads the same reversed.' },
  ],
};
