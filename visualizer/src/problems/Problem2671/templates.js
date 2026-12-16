// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counter class: each command updates a count map, and queries read it directly.

const SIMILAR = [
  { number: 2353, title: 'Design a Food Rating System', relation: 'similar_to', pattern: 'maintain lookup maps updated by each command' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'store values by key with add and query operations' },
];

const CODE = `from collections import Counter

class FrequencyTracker:
    def __init__(self):
        self.count = Counter()
        self.by_freq = Counter()     # how many values have each frequency

    def add(self, number):
        old = self.count[number]
        if old:
            self.by_freq[old] -= 1
        self.count[number] += 1
        self.by_freq[old + 1] += 1

    def delete_one(self, number):
        if self.count[number] == 0:
            return
        old = self.count[number]
        self.by_freq[old] -= 1
        self.count[number] -= 1
        if old - 1:
            self.by_freq[old - 1] += 1

    def has_frequency(self, frequency):
        return self.by_freq[frequency] > 0
`;

export const template = {
  category: 'Design',
  pattern: 'Two maps kept in sync',
  templateName: 'two-map-counter',
  title: 'Frequency tracker',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query type', text: 'Add queries that read the count map or the frequency map.' },
    { name: 'Delete rule', text: 'Change what happens when a value is not present.' },
  ],
  patterns: [
    { name: 'Update both maps', text: 'Each change adjusts the value count and the frequency count together.' },
    { name: 'Constant time', text: 'Each command touches only a couple of entries.' },
  ],
};
