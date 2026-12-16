// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Give each group of positions a fresh letter, rebuild the LCP table, and compare it with the input.

const CODE = `letter = 0
word = [None] * n
for i in range(n):
    if word[i] is None:
        if letter == 26: return ""
        for j in range(i, n):
            if lcp[i][j] > 0: word[j] = letter_char(letter)
        letter += 1
rebuilt = compute_lcp(word)
return "".join(word) if rebuilt == lcp else ""
`;

const SIMILAR = [
  { number: 2223, title: 'Sum of Scores of Built Strings', relation: 'similar_to', pattern: 'prefix-match lengths between positions' },
  { number: 1392, title: 'Longest Happy Prefix', relation: 'similar_to', pattern: 'prefix matching inside one string' },
];

export const template = {
  category: 'Array',
  pattern: 'Group equal letters, then verify the table',
  templateName: 'lcp-group-verify',
  title: 'Find the String with LCP',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Letter budget', text: 'Only 26 letters exist; more groups mean no answer.' },
    { name: 'Diagonal', text: 'LCP of a position with itself is its length left.' },
    { name: 'Verification', text: 'Rebuild the table to confirm the word.' },
  ],
  patterns: [
    { name: 'Group then verify', text: 'Positions that share a letter form groups, then the table is rebuilt.' },
    { name: 'Fresh letter', text: 'Each new group gets the next unused letter.' },
    { name: 'Consistency check', text: 'A rebuilt table that differs means no word exists.' },
  ],
};
