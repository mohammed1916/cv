// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the Fenwick tree count: for each new value, count how many earlier values in one array are greater.

const SIMILAR = [
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'Fenwick tree over compressed values for running counts' },
];

const CODE = `def count_greater_before(values):
    ranks = {v: i + 1 for i, v in enumerate(sorted(set(values)))}   # compress values
    size = len(ranks)
    tree = [0] * (size + 1)
    def add(i):
        while i <= size:
            tree[i] += 1
            i += i & -i
    def prefix(i):
        total = 0
        while i > 0:
            total += tree[i]
            i -= i & -i
        return total
    out = []
    for seen, v in enumerate(values):
        out.append(seen - prefix(ranks[v]))   # earlier values strictly greater than v
        add(ranks[v])
    return out
`;

export const template = {
  category: 'Data Structures',
  pattern: 'Fenwick tree with compressed values',
  templateName: 'fenwick-greater-count',
  title: 'Distribute elements into two arrays',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison', text: 'Count smaller instead of greater by changing the prefix query.' },
    { name: 'Two arrays', text: 'Keep one tree per array when the counts must be split by destination.' },
  ],
  patterns: [
    { name: 'Coordinate compression', text: 'Map values to ranks so the tree size stays small.' },
    { name: 'Running count', text: 'Query before inserting so only earlier values are counted.' },
  ],
};
