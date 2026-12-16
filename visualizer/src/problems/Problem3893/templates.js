// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the intervals by their end and greedily takes each interval that starts after the last one kept.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals by end and take the ones that do not overlap' },
];

const CODE = `def max_team_size(intervals):
    intervals = sorted(intervals, key=lambda p: p[1])
    count = 0
    last_end = float("-inf")
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest end first',
  templateName: 'earliest-end-greedy',
  title: 'Maximum team size with overlapping intervals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Overlap rule', text: 'Change the start test if touching intervals count as overlapping.' },
    { name: 'Team rule', text: 'Change the count to the team constraint in the statement.' },
  ],
  patterns: [
    { name: 'Earliest end', text: 'Ending early leaves the most room for the next interval.' },
    { name: 'Greedy pick', text: 'Each interval is taken when it fits after the last taken one.' },
  ],
};
