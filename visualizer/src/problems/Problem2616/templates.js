// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the binary search on the answer: test a candidate limit by counting how many disjoint pairs fit under it.

const SIMILAR = [
  { number: 719, title: 'Find K-th Smallest Pair Distance', relation: 'similar_to', pattern: 'binary search on the distance, counting pairs under each guess' },
  { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on the answer with a feasibility count' },
];

const CODE = `def min_max_difference(nums, p):
    values = sorted(nums)
    def pair_count(limit):
        pairs = 0
        i = 0
        while i + 1 < len(values):
            if values[i + 1] - values[i] <= limit:   # adjacent values make a pair
                pairs += 1
                i += 2
            else:
                i += 1
        return pairs
    low, high = 0, values[-1] - values[0]
    while low < high:
        mid = (low + high) // 2
        if pair_count(mid) >= p:
            high = mid
        else:
            low = mid + 1
    return low
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Search the answer with a greedy count',
  templateName: 'search-answer-greedy-count',
  title: 'Smallest largest gap among p disjoint pairs',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Objective', text: 'Change the count test if the pairs must be non-adjacent or of a set size.' },
    { name: 'Upper bound', text: 'Start the search from the largest possible gap for the input.' },
    { name: 'Zero pairs', text: 'With p equal to zero, the answer is the lowest bound.' },
  ],
  patterns: [
    { name: 'Monotone feasibility', text: 'If p pairs fit under a limit, a looser limit also fits.' },
    { name: 'Greedy count', text: 'Adjacent pairs in sorted order give the most pairs under a limit.' },
    { name: 'Bounds shrink to the answer', text: 'Each test halves the range that contains the answer.' },
  ],
};
