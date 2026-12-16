// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the count-and-keep: count how many lists contain each value, then keep values that appear in all of them.

const SIMILAR = [
  { number: 349, title: 'Intersection of Two Arrays', relation: 'variation_of', pattern: 'count distinct appearances, keep values seen in every list' },
  { number: 1213, title: 'Intersection of Three Sorted Arrays', relation: 'similar_to', pattern: 'walk sorted lists together and keep the common values' },
];

const CODE = `def intersection(lists):
    counts = {}
    for arr in lists:
        for value in set(arr):          # each list counts a value at most once
            counts[value] = counts.get(value, 0) + 1
    keep = [v for v, c in counts.items() if c == len(lists)]
    return sorted(keep)
`;

export const template = {
  category: 'Hashing',
  pattern: 'Count appearances across lists',
  templateName: 'count-in-every-list',
  title: 'Values present in every array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Keep values seen in at least k lists by changing the final equality test.' },
    { name: 'Sorted inputs', text: 'If every list is sorted, walk them with pointers and use no hash map.' },
    { name: 'Output order', text: 'Sort the answer when the output must be in value order.' },
  ],
  patterns: [
    { name: 'Per-list uniqueness', text: 'Counting each list once keeps a value from scoring twice in one list.' },
    { name: 'Equal to list count', text: 'A value is in the answer when its count equals the number of lists.' },
    { name: 'Small value range', text: 'Small integer values allow a plain counting array instead of a map.' },
  ],
};
