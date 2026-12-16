// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the grouped permission summary: aggregate each user's permission bits, then report the combined set.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a hash map summarises values per key' },
];

const CODE = `# Sketch in Python: rows are (user, permission_bits).
def combined_permissions(rows):
    out = {}
    for user, bits in rows:
        out[user] = out.get(user, 0) | bits      # OR the bit flags of one user
    return dict(sorted(out.items()))
`;

export const template = {
  category: 'SQL',
  pattern: 'Aggregate flags per group',
  templateName: 'group-flag-aggregate',
  title: 'Bitwise user permissions analysis',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Use AND to keep only permissions every row has.' },
    { name: 'Output', text: 'Report the count of bits instead of the mask when the question asks for it.' },
  ],
  patterns: [
    { name: 'Bitmask per group', text: 'A group stores its permissions as one number.' },
    { name: 'Combine with OR', text: 'Any row that has a permission adds it to the group.' },
  ],
};
