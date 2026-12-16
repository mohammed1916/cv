// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the suffix-count method: for each index, count later indices that differ in parity.

const SIMILAR = [
  { number: 1365, title: 'How Many Numbers Are Smaller Than the Current Number', relation: 'similar_to', pattern: 'count elements that satisfy a comparison against each index' },
  { number: 2425, title: 'Bitwise XOR of All Pairings', relation: 'similar_to', pattern: 'parity of values decides which pairs count' },
];

const CODE = `def count_opposite_parity_after(nums):
    n = len(nums)
    answer = [0] * n
    for i in range(n):
        for j in range(i + 1, n):
            if (nums[i] + nums[j]) % 2 == 1:
                answer[i] += 1
    return answer
`;

export const template = {
  category: 'Arrays',
  pattern: 'Count later elements by parity',
  templateName: 'suffix-parity-count',
  title: 'Count later indices with opposite parity',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Matching rule', text: 'Change the parity test to count equal parity or a fixed residue.' },
    { name: 'Direction', text: 'Scan from the right to count earlier indices instead.' },
    { name: 'Output', text: 'Store one count per index in the same order as the input.' },
  ],
  patterns: [
    { name: 'Parity split', text: 'Two values differ in parity when their sum is odd.' },
    { name: 'Suffix counts', text: 'A right-to-left scan with two counters avoids the nested loop.' },
    { name: 'Index order', text: 'Keep answers aligned with the original positions.' },
  ],
};
