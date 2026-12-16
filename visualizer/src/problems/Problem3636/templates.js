// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a sorted list of values per query set and answers each threshold query by binary search.

const SIMILAR = [
  { number: 35, title: 'Search Insert Position', relation: 'similar_to', pattern: 'binary search for the first position at or past a value' },
  { number: 1649, title: 'Create Sorted Array through Instructions', relation: 'similar_to', pattern: 'count values below a bound with a sorted structure' },
];

const CODE = `from bisect import bisect_left, insort

def threshold_queries(values, queries):
    # values[i] is the list of items in a group; queries ask how many items pass a threshold
    answers = []
    for group, threshold in queries:
        items = values[group]            # kept sorted by insort
        pos = bisect_left(items, threshold)
        answers.append(len(items) - pos)
    return answers

def add_item(values, group, item):
    insort(values[group], item)          # keep the list sorted after each insert
`;

export const template = {
  category: 'Binary Search',
  pattern: 'Sorted lists and threshold counts',
  templateName: 'sorted-threshold-count',
  title: 'Threshold majority queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Swap bisect_left for bisect_right when a threshold is inclusive.' },
    { name: 'Majority rule', text: 'Compare the count with half the group size when a majority is needed.' },
  ],
  patterns: [
    { name: 'Sorted once', text: 'Keeping values sorted turns every threshold query into one binary search.' },
    { name: 'Count by position', text: 'The number of passing items is the gap from the found position to the end.' },
  ],
};
