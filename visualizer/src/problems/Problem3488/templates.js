// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a sorted list per value with a binary search for the nearest neighbour on the circle.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a map from value to positions answers a lookup' },
  { number: 2080, title: 'Range Frequency Queries', relation: 'similar_to', pattern: 'positions per value with binary search' },
];

const CODE = `from bisect import bisect_left
from collections import defaultdict

def closest_equal_distances(nums, queries):
    n = len(nums)
    pos = defaultdict(list)
    for i, v in enumerate(nums):
        pos[v].append(i)
    answers = []
    for q in queries:
        group = pos[nums[q]]
        if len(group) == 1:
            answers.append(-1)
            continue
        k = bisect_left(group, q)
        left = group[k - 1]
        right = group[(k + 1) % len(group)]
        d1 = min(abs(q - left), n - abs(q - left))
        d2 = min(abs(right - q), n - abs(right - q))
        answers.append(min(d1, d2))
    return answers
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Positions per value, nearest on a circle',
  templateName: 'positions-nearest-circle',
  title: 'Nearest equal value distance on a circle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Circle or line', text: 'Drop the wrap-around distance when the array is not circular.' },
    { name: 'Query type', text: 'Change the query to return the position instead of the distance.' },
    { name: 'No match', text: 'Change the no-match value when a single occurrence should return another answer.' },
  ],
  patterns: [
    { name: 'Positions list', text: 'Each value keeps a sorted list of its positions.' },
    { name: 'Neighbour search', text: 'Binary search finds the two closest occurrences of the same value.' },
  ],
};
