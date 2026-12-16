// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a search from the largest candidate down: the left half decides the palindrome, so try heads from the top.

export const template = {
  category: 'Number Theory',
  pattern: 'Largest mirrored candidate first',
  templateName: 'palindrome-head-search',
  title: 'Find the largest palindrome divisible by K',
  similarProblems: [
    { number: 9, title: 'Palindrome Number', relation: 'similar_to', pattern: 'mirror the digits and compare' },
    { number: 2844, title: 'Minimum Operations to Make a Special Number', relation: 'similar_to', pattern: 'digit choices checked against a divisibility rule' },
  ],
  code: `def largest_palindrome(n, k):
    half = (n + 1) // 2
    # the first half decides the whole palindrome, so try heads from the largest
    for head in range(10 ** half - 1, 10 ** (half - 1) - 1, -1):
        s = str(head)
        full = s + s[::-1][n % 2:]
        if int(full) % k == 0:
            return full
    return ""
`,
  commonChanges: [
    { name: 'Length', text: 'Odd and even lengths differ only in whether the middle digit is mirrored.' },
    { name: 'Divisor', text: 'A different K changes the remainder test only.' },
  ],
  patterns: [
    { name: 'Mirror pairs', text: 'Only half of a palindrome is free; the other half is forced.' },
  ],
};
