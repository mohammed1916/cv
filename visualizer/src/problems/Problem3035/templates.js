// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy pairing by length: sort the words, then give the shortest words the most palindrome slots.

const SIMILAR = [
  { number: 409, title: 'Longest Palindrome', relation: 'similar_to', pattern: 'pair up equal characters, keep one odd one for the centre' },
];

const CODE = `from collections import Counter

def max_palindromes(words):
    letters = Counter()
    for w in words:
        letters.update(w)
    pairs = sum(v // 2 for v in letters.values())   # pairs usable in any palindrome
    odd_centres = sum(v % 2 for v in letters.values())
    count = 0
    for length in sorted(len(w) for w in words):    # shortest words need fewest pairs
        need = length // 2
        if need <= pairs:
            pairs -= need
            count += 1
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Pair characters by count',
  templateName: 'character-pair-greedy',
  title: 'Maximum palindromes after operations',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Change the counting when operations can move characters between words.' },
    { name: 'Length order', text: 'Sort the words by length and fill the shortest first when the word lengths matter.' },
  ],
  patterns: [
    { name: 'Pairs', text: 'Each palindrome needs pairs of equal characters.' },
    { name: 'Centre slot', text: 'One odd character can go in the middle of an odd-length palindrome.' },
  ],
};
