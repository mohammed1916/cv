// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the prefix-table method: dp[i][j] records whether the first i text characters match the first j pattern tokens,
// and a starred token is handled as either zero copies or one more copy.

const SIMILAR = [
  { number: 44, title: 'Wildcard Matching', relation: 'similar_to', pattern: 'the same prefix table, but the star matches any run of characters rather than repeating one token' },
  { number: 97, title: 'Interleaving String', relation: 'similar_to', pattern: 'a boolean table over two prefixes, filled cell by cell from the cells above and to the left' },
  { number: 72, title: 'Edit Distance', relation: 'similar_to', pattern: 'a two-index table where each cell is decided by the diagonal and the neighbouring cells' },
];

const CODE = `def matches(char, token):
    return token == '.' or token == char

def is_match(text, pattern):
    m, n = len(text), len(pattern)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if pattern[j - 1] == '*':
            dp[0][j] = dp[0][j - 2]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if pattern[j - 1] == '*':
                dp[i][j] = dp[i][j - 2]
                if matches(text[i - 1], pattern[j - 2]) and dp[i - 1][j]:
                    dp[i][j] = True
            else:
                dp[i][j] = matches(text[i - 1], pattern[j - 1]) and dp[i - 1][j - 1]
    return dp[m][n]
`;

export const template = {
  category: 'Dynamic programming',
  pattern: 'Prefix table with a star choice',
  templateName: 'prefix-table-star-choice',
  title: 'Regular expression matching',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wildcard alphabet', text: 'If the pattern symbol matches any character on its own, the character test is always true and only the table recurrence stays the same.' },
    { name: 'Star meaning', text: 'If a star can stand for any run rather than repeats of the token before it, the one-more-copy cell becomes a copy from the row above in the same column.' },
    { name: 'Empty input', text: 'Empty text and empty pattern are both valid, so the base row and column must be filled before the main loops run.' },
  ],
  patterns: [
    { name: 'Base row for stars', text: 'A star can disappear, so the first row copies the value two columns back whenever a star appears in the pattern.' },
    { name: 'Two choices per star', text: 'A starred token either drops out, which reads two columns left, or absorbs one more matching text character, which reads the row above.' },
    { name: 'Cells use prefixes', text: 'Every cell answers a question about a prefix pair, so each cell depends only on cells already filled above or to the left.' },
  ],
};
