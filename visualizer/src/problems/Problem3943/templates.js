// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the frequency-count method: track how many items share each value and update the pair count on each change.

const SIMILAR = [
  { number: 1512, title: 'Number of Good Pairs', relation: 'similar_to', pattern: 'count pairs from value frequencies' },
];

const CODE = `from collections import Counter

def pairs_after_increments(values, queries):
    freq = Counter(values)
    pairs = sum(c * (c - 1) // 2 for c in freq.values())
    answers = []
    for kind, *args in queries:
        if kind == 1:
            x, = args
            c = freq[x]
            pairs -= c * (c - 1) // 2
            freq[x] = c + 1
            pairs += (c + 1) * c // 2
        else:
            answers.append(pairs)
    return answers
`;

export const template = {
  category: 'Hashing',
  pattern: 'Pairs from frequencies',
  templateName: 'frequency-pair-update',
  title: 'Number of pairs after increments',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Pair rule', text: 'Change the formula when pairs need different values.' },
    { name: 'Update type', text: 'Subtract the old contribution and add the new one for each change.' },
    { name: 'Query type', text: 'Answer only the query kind the task asks for.' },
  ],
  patterns: [
    { name: 'Count update', text: 'Only the changed value affects the answer, so update just its contribution.' },
    { name: 'Frequency map', text: 'A counter stores how many copies each value has.' },
    { name: 'Incremental answer', text: 'Keep the running total instead of recounting.' },
  ],
};
