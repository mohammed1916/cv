// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is bucket sort by frequency: count each value, group values by count, then read the buckets from the highest count down.

const SIMILAR = [
  { number: 692, title: 'Top K Frequent Words', relation: 'variation_of', pattern: 'the same frequency count, but ties are broken by the word itself' },
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'select the k best items by a ranking rather than by the values themselves' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'count occurrences first, then order the groups by how often they appear' },
];

const CODE = `from collections import Counter

def top_k_frequent(nums, k):
    count = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for value, c in count.items():
        buckets[c].append(value)
    result = []
    for f in range(len(nums), 0, -1):
        for value in buckets[f]:
            result.append(value)
            if len(result) == k:
                return result
    return result
`;

export const template = {
  category: 'Hashing',
  pattern: 'Bucket by frequency, read from the top',
  templateName: 'frequency-bucket-sort',
  title: 'Top K frequent elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Ranking key', text: 'Change what is counted (characters, words, pairs) and the buckets are filled from the same counts.' },
    { name: 'Tie rule', text: 'When several values share a count, order inside a bucket by a second key, or sort that bucket only, and the scan stays the same.' },
    { name: 'Heap instead', text: 'When the count range is large or k is small, a min-heap of size k gives the same answer in O(n log k) without the bucket array.' },
  ],
  patterns: [
    { name: 'Index by count', text: 'A count can never exceed the length of the input, so an array indexed by count is a safe place to group values without sorting.' },
    { name: 'Scan from the top', text: 'Reading buckets from the highest count down yields the most frequent values first, and the scan stops as soon as k values are collected.' },
    { name: 'Count, then group', text: 'Separating the counting pass from the grouping pass keeps each step simple and lets one count table serve several queries.' },
  ],
};
