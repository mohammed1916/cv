// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the pair tally with one replacement: count equal adjacent pairs, then test the best single replacement.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'count matching pairs with a map' },
  { number: 2099, title: 'Find Subsequence of Length K With the Largest Sum', relation: 'similar_to', pattern: 'choose a best subset from counts' },
];

const CODE = `from collections import Counter

def max_equal_pairs_one_replacement(nums):
    equal = sum(1 for a, b in zip(nums, nums[1:]) if a == b)
    best = equal
    for i in range(len(nums)):
        for x in set(nums):
            trial = nums[:i] + [x] + nums[i + 1:]
            value = sum(1 for a, b in zip(trial, trial[1:]) if a == b)
            best = max(best, value)
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Adjacent pair tally',
  templateName: 'pair-tally-replace',
  title: 'Maximum equal adjacent pairs after at most one replacement',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Replacements', text: 'Change how many replacements are allowed.' },
    { name: 'Pair rule', text: 'Count pairs with a different relation than equality.' },
    { name: 'Candidate values', text: 'Restrict the replacement values to those already present.' },
  ],
  patterns: [
    { name: 'Adjacent pairs', text: 'Each neighbour pair is one potential match.' },
    { name: 'Best change', text: 'A single change affects only the pairs around it.' },
    { name: 'Tally', text: 'Count the pairs once and update them when a value changes.' },
  ],
};
