// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template counts each letter across the whole string, then keeps every character whose total is below the limit.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count letters first, then filter by count' },
  { number: 1207, title: 'Unique Number of Occurrences', relation: 'similar_to', pattern: 'frequency table, then a test on the counts' },
];

const CODE = `from collections import Counter

def filter_by_frequency(s, k):
    totals = Counter(s)                  # total occurrences of each letter
    return "".join(ch for ch in s if totals[ch] < k)
`;

export const template = {
  category: 'Strings',
  pattern: 'Count, then filter by total',
  templateName: 'frequency-filter',
  title: 'Filter characters by frequency',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Threshold', text: 'Change the comparison to at most k, or to at least k, as the statement requires.' },
    { name: 'Keep or drop', text: 'Invert the filter when the question asks for the characters to remove.' },
  ],
  patterns: [
    { name: 'Totals first', text: 'Each letter is judged by its total across the string, not by its position.' },
    { name: 'Order kept', text: 'The filtered result keeps the original order of the characters.' },
  ],
};
