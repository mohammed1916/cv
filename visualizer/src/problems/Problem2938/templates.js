// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer count: each black ball must move past the white balls to its right.

const SIMILAR = [
  { number: 283, title: 'Move Zeroes', relation: 'similar_to', pattern: 'move one kind of value to the front in one pass' },
  { number: 905, title: 'Sort Array By Parity', relation: 'similar_to', pattern: 'partition values with a write pointer' },
];

const CODE = `def minimum_steps(s):
    ones_seen = 0          # white balls placed to the left so far
    steps = 0
    for ch in s:
        if ch == "1":
            ones_seen += 1
        else:
            steps += ones_seen   # this zero is passed by every one before it
    return steps
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Count swaps by partition position',
  templateName: 'partition-count-swaps',
  title: 'Separate black and white balls',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Target side', text: 'Count the other kind when the target is the right side.' },
    { name: 'Cost unit', text: 'Use a weighted count when each move has a cost per position.' },
  ],
  patterns: [
    { name: 'Running count', text: 'A single pass keeps how many items of one kind have been seen.' },
    { name: 'Partition cost', text: 'Each item crosses every earlier item of the other kind once.' },
  ],
};
