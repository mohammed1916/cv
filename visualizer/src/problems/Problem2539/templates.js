// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting DP over prefixes, where each new character extends every earlier count.

const SIMILAR = [
  { number: 115, title: 'Distinct Subsequences', relation: 'variation_of', pattern: 'DP over prefixes, extended by each character' },
  { number: 940, title: 'Distinct Subsequences II', relation: 'similar_to', pattern: 'count distinct subsequences by last-seen position' },
];

const CODE = `def count_distinct(s):
    MOD = 10**9 + 7
    last = [0] * 26     # total before the previous use of each letter
    total = 1           # includes the empty subsequence
    for ch in s:
        c = ord(ch) - ord("a")
        new_total = (2 * total - last[c]) % MOD
        last[c] = total
        total = new_total
    return (total - 1) % MOD
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Counting subsequences by ending',
  templateName: 'subsequence-count-by-last-char',
  title: 'Count the number of good subsequences',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet size', text: 'Change the array size when the characters come from a wider set.' },
    { name: 'Goodness rule', text: 'Change the filter on counted subsequences, which changes what is added to the total.' },
  ],
  patterns: [
    { name: 'Track by last character', text: 'Subsequences ending in the same letter are counted once, so keep one total per letter.' },
    { name: 'Modular counts', text: 'Reduce every running total modulo the required prime.' },
  ],
};
