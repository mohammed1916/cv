// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an insertion sort on a two-part key: each item moves left past items that rank after it.

const SIMILAR = [
  { number: 912, title: 'Sort an Array', relation: 'similar_to', pattern: 'order a list by a comparison key' },
  { number: 179, title: 'Largest Number', relation: 'similar_to', pattern: 'sort with a custom comparison rule' },
];

const CODE = `def sort_threats(threats):
    # each threat is [id, severity, exploitability]; higher severity first, then higher exploitability
    order = [list(t) for t in threats]
    for i in range(1, len(order)):
        current = order[i]
        j = i
        while j > 0 and before(current, order[j - 1]):
            order[j] = order[j - 1]      # shift the earlier item right
            j -= 1
        order[j] = current
    return [t[0] for t in order]

def before(a, b):
    if a[1] != b[1]:
        return a[1] > b[1]
    return a[2] > b[2]
`;

export const template = {
  category: 'Sorting',
  pattern: 'Insertion sort with a two-part key',
  templateName: 'insertion-two-key',
  title: 'Sort threats by severity and exploitability',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key order', text: 'Swap the comparison fields when a different field comes first.' },
    { name: 'Tie-break', text: 'Add a third comparison for the id when equal keys must be ordered.' },
  ],
  patterns: [
    { name: 'Insert in place', text: 'Each item is placed among the sorted prefix by shifting larger items right.' },
    { name: 'Stable on ties', text: 'Using a strict comparison keeps items with equal keys in their input order.' },
  ],
};
