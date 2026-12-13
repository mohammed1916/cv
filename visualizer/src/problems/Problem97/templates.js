// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a two-dimensional prefix DP over two strings, compressed to one row: each cell records whether a prefix of the first string and a prefix of the second can together spell the matching prefix of the target.

const SIMILAR = [
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'two prefixes index a 2D table, and each cell is built from the cell above or to the left' },
  { number: 1143, title: 'Longest Common Subsequence', relation: 'similar_to', pattern: 'a grid over two strings where each cell depends on its upper and left neighbours' },
  { number: 583, title: 'Delete Operation for Two Strings', relation: 'variation_of', pattern: 'the same two-string prefix grid, but the question asks about matched characters rather than a target string' },
];

const CODE = `def is_interleave(s1, s2, s3):
    m, n = len(s1), len(s2)
    if m + n != len(s3):
        return False
    row = [False] * (n + 1)
    for i in range(m + 1):
        for j in range(n + 1):
            if i == 0 and j == 0:
                row[j] = True
            elif i == 0:
                row[j] = row[j - 1] and s2[j - 1] == s3[j - 1]
            elif j == 0:
                row[j] = row[j] and s1[i - 1] == s3[i - 1]
            else:
                k = i + j - 1
                row[j] = (row[j] and s1[i - 1] == s3[k]) or (row[j - 1] and s2[j - 1] == s3[k])
    return row[n]
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Two-string prefix grid with a rolling row',
  templateName: 'two-string-prefix-grid',
  title: 'Interleaving string',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target construction', text: 'When the target is built from two sources, keep the same grid and change only the rule that decides which source letter may be taken next.' },
    { name: 'Counting instead of testing', text: 'Replace the boolean in each cell with a count of ways; the same neighbours are combined by addition instead of OR.' },
    { name: 'Length mismatch', text: 'Check the total length first. When the lengths cannot match, the grid is never needed and the answer is decided immediately.' },
  ],
  patterns: [
    { name: 'Index by prefix lengths', text: 'Cell (i, j) describes the first i letters of one string and the first j letters of the other, so the target position is always i + j - 1.' },
    { name: 'Roll the row', text: 'Each cell only needs the cell above and the cell to the left, so a single array can be updated in place from left to right.' },
    { name: 'Base row and column', text: 'The first row and column have only one source string, so they are filled by a simple chain of matches before the general rule applies.' },
  ],
};
