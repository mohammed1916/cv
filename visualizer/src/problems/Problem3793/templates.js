// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template groups rows by user, sums the usage, and keeps the users above the threshold.

const SIMILAR = [
  { number: 596, title: 'Classes More Than 5 Students', relation: 'similar_to', pattern: 'group rows by a key and filter the groups with a count threshold' },
  { number: 182, title: 'Duplicate Emails', relation: 'similar_to', pattern: 'group rows and keep groups whose count exceeds one' },
];

const CODE = `from collections import defaultdict

def users_high_usage(rows, threshold):
    totals = defaultdict(int)
    for user, tokens in rows:
        totals[user] += tokens
    return sorted(u for u, t in totals.items() if t > threshold)
`;

export const template = {
  category: 'Aggregation',
  pattern: 'Group then filter',
  templateName: 'group-sum-filter',
  title: 'Find users with high token usage',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the comparison to the threshold or rule in the statement.' },
    { name: 'Output order', text: 'Sort the result by the key the statement names.' },
  ],
  patterns: [
    { name: 'Aggregate first', text: 'Sum per user before applying the threshold.' },
    { name: 'Filter groups', text: 'The filter applies to totals, not to single rows.' },
  ],
};
