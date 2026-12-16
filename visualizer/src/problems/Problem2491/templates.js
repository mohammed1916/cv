// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted pairing: pair the smallest with the largest, and every pair must have the same sum.

const CODE = `def team_chemistry(skill):
    values = sorted(skill)
    total = values[0] + values[-1]      # every pair must reach this sum
    chemistry = 0
    for left in range(len(values) // 2):
        right = len(values) - 1 - left
        if values[left] + values[right] != total:
            return -1
        chemistry += values[left] * values[right]
    return chemistry
`;

const SIMILAR = [
  { number: 1877, title: 'Minimize Maximum Pair Sum in Array', relation: 'similar_to', pattern: 'sort, then pair smallest with largest' },
  { number: 1679, title: 'Max Number of K-Sum Pairs', relation: 'similar_to', pattern: 'pair values that reach one fixed total' },
];

export const template = {
  category: 'Sorting',
  pattern: 'Pair the ends of a sorted list',
  templateName: 'sorted-end-pairs',
  title: 'Equal-sum teams and the sum of their products',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target sum', text: 'Change the required pair sum if the teams use a different rule.' },
    { name: 'Output', text: 'Return the list of pairs when the teams are needed, not only the total.' },
    { name: 'Odd count', text: 'Return the failure value early when the count cannot be split into pairs.' },
  ],
  patterns: [
    { name: 'Sorted ends', text: 'The smallest and largest must be paired for a fixed sum to be possible.' },
    { name: 'Check as you go', text: 'The first mismatch proves the answer is impossible.' },
    { name: 'Half the list', text: 'Walking half the list covers every pair once.' },
  ],
};
