// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting table: each item either joins an existing group or starts a new one.

const SIMILAR = [
  { number: 1866, title: 'Number of Ways to Rearrange Sticks With K Sticks Visible', relation: 'similar_to', pattern: 'the same Stirling-number recurrence' },
  { number: 1621, title: 'Number of Sets of K Non-Overlapping Line Segments', relation: 'similar_to', pattern: 'a table of counts over items and groups' },
  { number: 96, title: 'Unique Binary Search Trees', relation: 'general_pattern', pattern: 'a table that combines smaller cases' },
];

const CODE = `def count_ways(n, k):
    MOD = 1000000007
    table = [[0] * (k + 1) for _ in range(n + 1)]
    table[0][0] = 1
    for i in range(1, n + 1):
        for j in range(1, k + 1):
            # join one of the j bags, or open a new bag
            table[i][j] = (j * table[i - 1][j] + table[i - 1][j - 1]) % MOD
    return table[n][k]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Table of ways with a join or open choice',
  templateName: 'join-or-open-table',
  title: 'Count ways to split items into non-empty groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Groups may be empty', text: 'Sum the table over fewer groups when empty bags are allowed.' },
    { name: 'Labelled bags', text: 'Multiply by the factorial of the group count when the bags are labelled.' },
    { name: 'Modulus', text: 'Change the modulus only when the statement sets a different one.' },
  ],
  patterns: [
    { name: 'Last item decides', text: 'Each new item either joins a bag or starts one, so the table splits into two cases.' },
    { name: 'Modular sums', text: 'Reduce every step by the modulus so the numbers stay small.' },
    { name: 'Base case', text: 'Zero items in zero groups is the single starting count.' },
  ],
};
