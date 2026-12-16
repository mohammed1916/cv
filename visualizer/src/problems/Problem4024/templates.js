// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the nearest-candidate scan: keep the candidate with the smallest distance, breaking ties by index.

const SIMILAR = [
  { number: 1046, title: 'Last Stone Weight', relation: 'similar_to', pattern: 'pick the best candidate in a single scan' },
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'track the closest or latest item' },
];

const CODE = `def nearest_reachable(positions, reach, target):
    best = None
    best_distance = float("inf")
    for i, (x, y) in enumerate(positions):
        d = abs(x - target[0]) + abs(y - target[1])
        if d < best_distance and d <= reach[i]:
            best = i
            best_distance = d
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Nearest valid candidate',
  templateName: 'nearest-candidate-scan',
  title: 'Nearest reachable drone to the target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Use the distance measure the task defines.' },
    { name: 'Validity', text: 'Change the reachability test for each candidate.' },
    { name: 'Ties', text: 'Break ties by the rule the statement gives.' },
  ],
  patterns: [
    { name: 'Best so far', text: 'Keep the closest valid candidate seen so far.' },
    { name: 'Filter then pick', text: 'Only valid candidates can become the best.' },
    { name: 'Single pass', text: 'One scan is enough.' },
  ],
};
