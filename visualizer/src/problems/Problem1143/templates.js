// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-sequence table method: cell (i, j) answers the question for the first i items of one sequence and the first j items of the other.

const SIMILAR = [
  { number: 583, title: 'Delete Operation for Two Strings', relation: 'variation_of', pattern: 'the same common-prefix table, where the answer is the total length minus twice the common length' },
  { number: 1035, title: 'Uncrossed Lines', relation: 'variation_of', pattern: 'the same table with the same match and skip rule, applied to two number lists' },
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'a two-sequence table whose match and skip rules carry edit costs instead of lengths' },
];

const CODE = `def longest_common_subsequence(first, second):
    rows, cols = len(first), len(second)
    table = [[0] * (cols + 1) for _ in range(rows + 1)]
    for i in range(1, rows + 1):
        for j in range(1, cols + 1):
            if first[i - 1] == second[j - 1]:
                table[i][j] = table[i - 1][j - 1] + 1
            else:
                table[i][j] = max(table[i - 1][j], table[i][j - 1])
    return table[rows][cols]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-sequence table: match extends the diagonal, otherwise take the better neighbour',
  templateName: 'two-sequence-lcs-table',
  title: 'Longest common subsequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score rule', text: 'Change the value gained on a match or the penalty for a skip (costs, weights, or lengths) and the same table still holds the best score for every prefix pair.' },
    { name: 'Extra operations', text: 'Add more transitions, such as replacing a letter or deleting one, by adding one more candidate to the max or min when a cell is filled.' },
    { name: 'Return value', text: 'Return the score in the last cell, or the difference between the two lengths and that score when the question asks for deletions or insertions.' },
  ],
  patterns: [
    { name: 'Prefix pairs', text: 'Each cell covers one prefix of each sequence, so the full answer is read from the bottom-right corner after every smaller pair is filled.' },
    { name: 'Diagonal on match', text: 'When the two current items agree, the answer grows from the cell that drops both items, which is why that cell is read from the diagonal.' },
    { name: 'Best neighbour on mismatch', text: 'When the items differ, the answer is the better of dropping one item from either sequence, so the choice is made by comparing two already-filled cells.' },
  ],
};
