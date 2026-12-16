// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the majority test on a sorted list: the most common value decides how many pairs can be removed.

const SIMILAR = [
  { number: 169, title: 'Majority Element', relation: 'similar_to', pattern: 'count occurrences and compare with half the length' },
  { number: 1953, title: 'Maximum Number of Weeks for Which You Can Work', relation: 'similar_to', pattern: 'one dominant count limits how much can be paired off' },
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'the most frequent value decides whether a pairing is possible' },
];

const CODE = `def min_length_after_pair_removals(nums):
    counts = {}
    for value in nums:
        counts[value] = counts.get(value, 0) + 1
    most = max(counts.values())
    if most * 2 > len(nums):
        return most * 2 - len(nums)      # the rest cannot pair with the dominant value
    return len(nums) % 2                 # otherwise pair everything possible
`;

export const template = {
  category: 'Counting',
  pattern: 'Dominant value limits pairing',
  templateName: 'dominant-value-pairing',
  title: 'Fewest items left after removing pairs of unequal values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the pair condition if pairs must differ or match in another way.' },
    { name: 'Sorted input', text: 'With sorted input, read the largest group from the run lengths.' },
    { name: 'Parity', text: 'The leftover is the parity of the length when no value dominates.' },
  ],
  patterns: [
    { name: 'Dominant decides', text: 'When one value outnumbers the rest, the surplus is forced to remain.' },
    { name: 'Otherwise parity', text: 'When no value dominates, only an odd count leaves one behind.' },
    { name: 'Count once', text: 'One counting pass finds the dominant value.' },
  ],
};
