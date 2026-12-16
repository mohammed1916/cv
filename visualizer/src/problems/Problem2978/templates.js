// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the self join: match each row with its mirror row and keep one copy of each pair.

const SIMILAR = [
  { number: 180, title: 'Consecutive Numbers', relation: 'similar_to', pattern: 'self join on the same table to compare rows' },
];

const CODE = `# Sketch in Python: rows are (x, y) pairs from one table.
def symmetric_pairs(rows):
    seen = set(rows)
    out = []
    for x, y in rows:
        if x < y and (y, x) in seen:   # the mirror row exists; keep the smaller x first
            out.append((x, y))
    return sorted(out)
`;

export const template = {
  category: 'SQL',
  pattern: 'Self join with a mirror check',
  templateName: 'self-join-mirror-pairs',
  title: 'Symmetric coordinates',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key columns', text: 'Change the join keys to the columns that define a pair.' },
    { name: 'Order', text: 'Change the ordering rule for the output pairs.' },
  ],
  patterns: [
    { name: 'Mirror join', text: 'Joining a table to itself finds rows whose reversed values also exist.' },
    { name: 'Keep one copy', text: 'A strict comparison keeps each symmetric pair once.' },
  ],
};
