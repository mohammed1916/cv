// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit trie: a number conflicts when it is a prefix of another number or the reverse.

const SIMILAR = [
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'insert words into a trie and walk prefixes' },
  { number: 720, title: 'Longest Word in Dictionary', relation: 'similar_to', pattern: 'a trie answers whether a prefix is in the set' },
];

const CODE = `def has_prefix_conflict(numbers):
    root = {}
    for num in numbers:
        node = root
        for ch in num:
            if "end" in node:          # an earlier number is a prefix of this one
                return True
            node = node.setdefault(ch, {})
        if node:                       # this number is a prefix of a longer one
            return True
        node["end"] = True
    return False
`;

export const template = {
  category: 'Trie',
  pattern: 'Insert into a digit trie',
  templateName: 'digit-trie-prefix',
  title: 'Detect phone numbers that are prefixes of each other',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Alphabet', text: 'Change the key type when the strings use another alphabet.' },
    { name: 'Return value', text: 'Return the conflicting pair when the output needs it.' },
    { name: 'Duplicates', text: 'Decide whether repeated numbers count as a conflict.' },
  ],
  patterns: [
    { name: 'Insert and check', text: 'Each insert checks the path for an earlier end marker.' },
    { name: 'Prefix is a conflict', text: 'Any number that ends on a node with children is a prefix of another.' },
  ],
};
