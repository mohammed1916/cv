// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the circular window count: a group is alternating when its neighbours differ, and the wrap-around counts too.

const SIMILAR = [
  { number: 3101, title: 'Count Alternating Subarrays', relation: 'similar_to', pattern: 'count runs where neighbours alternate' },
];

const CODE = `def count_alternating_groups(colors):
    n = len(colors)
    count = 0
    for i in range(n):
        left = colors[(i - 1) % n]          # circular neighbours
        mid = colors[i]
        right = colors[(i + 1) % n]
        if left != mid and mid != right:
            count += 1
    return count
`;

export const template = {
  category: 'Arrays',
  pattern: 'Circular neighbours',
  templateName: 'circular-neighbour-check',
  title: 'Alternating groups I',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group size', text: 'Check a longer window of neighbours when the group size changes.' },
    { name: 'Wrap', text: 'Remove the modulo when the array is not circular.' },
  ],
  patterns: [
    { name: 'Circular index', text: 'Use modulo to wrap the ends of the array.' },
    { name: 'Local check', text: 'Each group depends only on its nearby values.' },
  ],
};
