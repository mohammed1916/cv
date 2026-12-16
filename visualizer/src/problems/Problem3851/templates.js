// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template sorts the requests by cost and takes them greedily while the running limit holds.

const SIMILAR = [
  { number: 455, title: 'Assign Cookies', relation: 'similar_to', pattern: 'sort and match greedily under a capacity' },
];

const CODE = `def max_requests(costs, limit):
    count = 0
    used = 0
    for c in sorted(costs):           # cheapest requests first
        if used + c > limit:
            break
        used += c
        count += 1
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Sort then take under a limit',
  templateName: 'sorted-greedy-limit',
  title: 'Maximum requests without violating the limit',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Value', text: 'Sort by the value the statement uses if requests have different values.' },
    { name: 'Limit', text: 'Change the running limit to the constraint in the statement.' },
  ],
  patterns: [
    { name: 'Cheapest first', text: 'Taking the cheapest items first maximises the count under a budget.' },
    { name: 'Stop at overflow', text: 'Once the next item breaks the limit, no later item fits either.' },
  ],
};
