// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the length-by-length count: build good strings with a state that is updated character by character.

const SIMILAR = [
  { number: 1155, title: 'Number of Dice Rolls With Target Sum', relation: 'similar_to', pattern: 'count sequences length by length' },
  { number: 2466, title: 'Count Ways To Build Good Strings', relation: 'similar_to', pattern: 'count strings with a length range' },
];

const CODE = `def count_good_strings(low, high, zero, one):
    MOD = 1000000007
    dp = [0] * (high + 1)
    dp[0] = 1
    for length in range(1, high + 1):
        if length >= zero:
            dp[length] = (dp[length] + dp[length - zero]) % MOD
        if length >= one:
            dp[length] = (dp[length] + dp[length - one]) % MOD
    return sum(dp[low:high + 1]) % MOD
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Count strings by length',
  templateName: 'length-count-dp',
  title: 'Count good strings',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Blocks', text: 'Change the block lengths that can be appended.' },
    { name: 'Range', text: 'Sum only the lengths in the required range.' },
    { name: 'Modulus', text: 'Reduce each count modulo the required value.' },
  ],
  patterns: [
    { name: 'Extend by blocks', text: 'Each good string of length n ends with a block appended to a shorter good string.' },
    { name: 'Table by length', text: 'Store the number of good strings for each length.' },
    { name: 'Range sum', text: 'Add the counts for lengths inside the range.' },
  ],
};
