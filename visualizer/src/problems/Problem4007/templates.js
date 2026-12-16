// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the count-by-value scan: group equal heights and keep the widest run that uses one height class.

const SIMILAR = [
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'widest rectangle from heights' },
  { number: 1950, title: 'Maximum Width of Binary Tree', relation: 'similar_to', pattern: 'width measured by positions' },
];

const CODE = `from collections import Counter

def widest_equal_height_fence(heights):
    counts = Counter(heights)
    best = 0
    for h, c in counts.items():
        best = max(best, h * c)
    return best
`;

export const template = {
  category: 'Hashing',
  pattern: 'Count by equal value',
  templateName: 'value-count-best',
  title: 'Widest equal-height fence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score', text: 'Change the score for a group of equal heights.' },
    { name: 'Contiguity', text: 'Require the chosen pieces to be adjacent when the task asks for it.' },
    { name: 'Ties', text: 'Break ties by the larger height when the rule needs it.' },
  ],
  patterns: [
    { name: 'Frequency map', text: 'Group originals by their value.' },
    { name: 'Best group', text: 'Keep the highest score among the groups.' },
    { name: 'One pass', text: 'Count once and read the best group.' },
  ],
};
