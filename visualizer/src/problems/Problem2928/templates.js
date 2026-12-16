// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the bounded enumeration: count every split where each share stays within the cap.

const SIMILAR = [
  { number: 15, title: '3Sum', relation: 'similar_to', pattern: 'enumerate combinations under a sum constraint' },
];

const CODE = `def distribute_candies(n, limit):
    count = 0
    for a in range(min(n, limit) + 1):          # first child
        for b in range(min(n - a, limit) + 1):  # second child
            c = n - a - b                       # third child takes the rest
            if 0 <= c <= limit:
                count += 1
    return count
`;

export const template = {
  category: 'Enumeration',
  pattern: 'Bounded nested enumeration',
  templateName: 'bounded-split-count',
  title: 'Distribute candies among children',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of parts', text: 'Add one nested loop for each extra part.' },
    { name: 'Lower bound', text: 'Change the range start when every part must receive at least one item.' },
  ],
  patterns: [
    { name: 'Clamp loops', text: 'Limit each loop by the remaining total and the cap so no branch is wasted.' },
    { name: 'Last part free', text: 'Compute the final part as the remainder and only check its bound.' },
  ],
};
