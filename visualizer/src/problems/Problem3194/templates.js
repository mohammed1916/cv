// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted pairing average: sort the values and average the smallest with the largest, pair by pair.

const SIMILAR = [
  { number: 1056, title: 'Two Sum Less Than K', relation: 'similar_to', pattern: 'sorted two-pointer pairing' },
];

const CODE = `def minimum_average(nums):
    values = sorted(nums)
    averages = []
    i, j = 0, len(values) - 1
    while i < j:
        averages.append((values[i] + values[j]) / 2)   # pair the smallest with the largest
        i += 1
        j -= 1
    return min(averages)
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Pair ends of a sorted list',
  templateName: 'sorted-end-pairs',
  title: 'Minimum average of smallest and largest elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pairing', text: 'Change the pair rule when the statement pairs values differently.' },
    { name: 'Output', text: 'Return the average list or a sum when the question asks for that.' },
  ],
  patterns: [
    { name: 'Two pointers', text: 'Ends of a sorted list give the pairs in order.' },
    { name: 'Track the best', text: 'Keep the smallest pair value as the pointers move.' },
  ],
};
