// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted pass with a marked set: take the smallest unmarked value and mark its neighbours.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'repeatedly take the best value from a heap' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def find_score(nums):
    order = sorted(range(len(nums)), key=lambda i: (nums[i], i))
    marked = [False] * (len(nums) + 2)
    score = 0
    for i in order:
        if marked[i + 1]:
            continue
        score += nums[i]
        marked[i] = marked[i + 1] = marked[i + 2] = True
    return score
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sorted greedy with marks',
  templateName: 'sorted-mark-neighbours',
  title: 'Find score of an array after marking all elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the sort key so equal values are taken in a different order.' },
    { name: 'Mark range', text: 'Change which neighbours get marked when an element is taken.' },
  ],
  patterns: [
    { name: 'Sort once', text: 'Process values from smallest to largest, breaking ties by index.' },
    { name: 'Skip marked items', text: 'A marked position is skipped, and marking uses an offset so the bounds stay simple.' },
  ],
};
