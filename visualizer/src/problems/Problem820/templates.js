// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the suffix-set reduction: a word covered by a longer word is removed, so only the kept words are encoded.

const SIMILAR = [
  { number: 208, title: 'Implement Trie (Prefix Tree)', relation: 'similar_to', pattern: 'insert words into a trie one character at a time, sharing common prefixes' },
  { number: 648, title: 'Replace Words', relation: 'similar_to', pattern: 'store the roots in a trie, then replace each word with the shortest root it starts with' },
  { number: 211, title: 'Design Add and Search Words Data Structure', relation: 'variation_of', pattern: 'a trie of words where a wildcard branches to every child' },
];

const CODE = `class Solution:
    def minimumLengthEncoding(self, words: List[str]) -> int:
        kept = set(words)
        for w in words:
            for k in range(1, len(w)):
                kept.discard(w[k:])
        return sum(len(w) + 1 for w in kept)
`;

export const template = {
  category: 'Trie',
  pattern: 'Suffix covering with a set (or reversed trie)',
  templateName: 'suffix-cover-reduce',
  title: 'Short encoding of words',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Prefix instead of suffix', text: 'Reverse each word first, or walk the trie from the other end, so that prefixes play the role of suffixes.' },
    { name: 'Separator cost', text: 'Change the per-word cost (here one extra character for the marker) without changing which words are kept.' },
    { name: 'Weighted words', text: 'Keep a value per word and sum the values of the kept words instead of their lengths.' },
  ],
  patterns: [
    { name: 'Covered means removed', text: 'A word whose suffix is another word needs no reference of its own, so each suffix found in the set is removed.' },
    { name: 'Set start, deletion finish', text: 'Start with every distinct word and delete the covered ones; what remains is the answer.' },
    { name: 'Trie for the same idea', text: 'A reversed-word trie keeps only the leaves, which are the words no other word ends with.' },
  ],
};
