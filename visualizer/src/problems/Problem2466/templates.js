// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the step count: each length is built from the lengths reached by adding one zero-block or one one-block.

const SIMILAR = [
  { number: 70, title: 'Climbing Stairs', relation: 'similar_to', pattern: 'ways to reach a length by adding fixed-size steps' },
  { number: 91, title: 'Decode Ways', relation: 'similar_to', pattern: 'table over lengths where each step adds one or more pieces' },
];

const CODE = `def count_good_strings(low, high, zero, one):
    MOD = 1000000007
    ways = [0] * (high + 1)
    ways[0] = 1                        # the empty string
    for length in range(1, high + 1):
        if length >= zero:
            ways[length] += ways[length - zero]
        if length >= one:
            ways[length] += ways[length - one]
        ways[length] %= MOD
    return sum(ways[low:high + 1]) % MOD
`;

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Lengths built by fixed steps',
  templateName: 'fixed-step-length-table',
  title: 'Count strings whose length is in a range built from two blocks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'More blocks', text: 'Add one more term per block size to the same table.' },
    { name: 'Exact length', text: 'Read a single entry instead of summing a range.' },
    { name: 'Modulus', text: 'Reduce the counts each step, as the table grows fast.' },
  ],
  patterns: [
    { name: 'Build from smaller lengths', text: 'Each length is the sum of the lengths one block shorter.' },
    { name: 'Empty base', text: 'The empty string is the single base count.' },
    { name: 'Range sum at the end', text: 'The answer adds every length in the allowed range.' },
  ],
};
