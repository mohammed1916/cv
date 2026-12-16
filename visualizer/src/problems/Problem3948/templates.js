// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy build-from-the-front method: place the largest achievable value at each position.

const SIMILAR = [
  { number: 2684, title: 'Maximum Number of Moves in a Grid', relation: 'similar_to', pattern: 'greedy extension from the front' },
  { number: 1673, title: 'Find the Most Competitive Subsequence', relation: 'similar_to', pattern: 'keep the best choice that still leaves enough room' },
];

const CODE = `def lexmax_mex_array(nums):
    n = len(nums)
    answer = []
    used = set()
    for i in range(n):
        best = 0
        while best in used:
            best += 1
        answer.append(best)
        used.add(best)
    return answer
`;

export const template = {
  category: 'Greedy',
  pattern: 'Build the best prefix',
  templateName: 'greedy-prefix-build',
  title: 'Lexicographically maximum MEX array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Candidate set', text: 'Replace the used set with the values that remain allowed.' },
    { name: 'Feasibility', text: 'Check that the rest of the array can still be completed before accepting a value.' },
    { name: 'Order', text: 'Build from the back when the constraint applies to the suffix.' },
  ],
  patterns: [
    { name: 'Greedy front', text: 'Take the largest value at each position that keeps the answer valid.' },
    { name: 'Used set', text: 'A set records values already placed.' },
    { name: 'Lexicographic order', text: 'Earlier positions matter most, so decide them first.' },
  ],
};
