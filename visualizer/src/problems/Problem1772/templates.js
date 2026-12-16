// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each feature in the responses and sorts by count, breaking ties by the original order.

const SIMILAR = [
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'count, then sort by count' },
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'similar_to', pattern: 'frequency as the primary sort key' },
];

const CODE = `def sort_features(features, responses):
    order = {name: i for i, name in enumerate(features)}
    count = {name: 0 for name in features}
    for text in responses:
        seen = set(text.split())
        for name in seen:
            if name in count:
                count[name] += 1
    return sorted(features, key=lambda f: (-count[f], order[f]))
`;

export const template = {
  category: 'Sorting',
  pattern: 'Count then sort with a tie break',
  templateName: 'count-then-sort',
  title: 'Sort features by popularity',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Change the second key when ties should go alphabetically or by a different order.' },
    { name: 'Count unit', text: 'Count each word once per response with a set, or count every occurrence.' },
    { name: 'Direction', text: 'Negate the count for descending order.' },
  ],
  patterns: [
    { name: 'Count once per response', text: 'A set removes repeat words in one response.' },
    { name: 'Composite key', text: 'A tuple key sorts by count and breaks ties by original position.' },
    { name: 'Stable input order', text: 'Using the index from the input keeps the tie break predictable.' },
  ],
};
