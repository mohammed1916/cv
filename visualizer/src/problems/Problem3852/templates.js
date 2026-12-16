// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts frequencies, then finds the smallest pair of values whose frequencies differ.

const SIMILAR = [
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'similar_to', pattern: 'count frequencies, then compare values by their counts' },
];

const CODE = `from collections import Counter

def smallest_pair_different_frequency(nums):
    freq = Counter(nums)
    vals = sorted(freq)
    best = None
    for i in range(len(vals)):
        for j in range(i + 1, len(vals)):
            if freq[vals[i]] != freq[vals[j]]:
                pair = (vals[i], vals[j])
                if best is None or pair < best:
                    best = pair
                break                  # later values only make larger pairs
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Frequency table then pairs',
  templateName: 'frequency-pair-search',
  title: 'Smallest pair with different frequencies',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair order', text: 'Change how the pair is compared, such as by sum or by index.' },
    { name: 'Frequency rule', text: 'Change what counts as different, such as a minimum gap.' },
  ],
  patterns: [
    { name: 'Count first', text: 'A frequency table turns the values into comparable counts.' },
    { name: 'Sorted scan', text: 'Sorted values make the smallest valid pair appear early.' },
  ],
};
