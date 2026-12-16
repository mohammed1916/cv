// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy flip sweep: scan left to right and flip the window whenever a zero is met at its start.

const SIMILAR = [
  { number: 995, title: 'Minimum Number of K Consecutive Bit Flips', relation: 'similar_to', pattern: 'greedy left-to-right flips with a window of flipped states' },
];

const CODE = `def min_operations(nums):
    flips = 0
    flipped = [0] * (len(nums) + 2)     # parity of flips that still cover index i
    current = 0
    for i, v in enumerate(nums):
        current ^= flipped[i]
        if (v ^ current) == 0:          # the value is 0 after current flips
            flips += 1
            current ^= 1
    return flips
`;

export const template = {
  category: 'Greedy',
  pattern: 'Left-to-right flips',
  templateName: 'greedy-flip-sweep',
  title: 'Minimum operations to make binary array elements equal to one II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Flip width', text: 'Change the number of positions each flip covers.' },
    { name: 'Target', text: 'Change the target value when the goal is zero instead of one.' },
  ],
  patterns: [
    { name: 'Greedy from the left', text: 'The first position that is wrong forces a flip now.' },
    { name: 'Parity state', text: 'Track whether the current position is flipped an odd number of times.' },
  ],
};
