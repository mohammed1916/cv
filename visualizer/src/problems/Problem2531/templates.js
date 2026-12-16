// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the count-of-distinct check: moving one letter changes the distinct count of each word by at most one.

const CODE = `def can_equalize(word1, word2):
    c1, c2 = {}, {}
    for ch in word1:
        c1[ch] = c1.get(ch, 0) + 1
    for ch in word2:
        c2[ch] = c2.get(ch, 0) + 1
    d1, d2 = len(c1), len(c2)
    for a in c1:                         # move a letter from word1 ...
        for b in c2:                     # ... and swap it with a letter from word2
            n1 = d1 - (1 if c1[a] == 1 else 0) + (0 if b in c1 else 1)
            n2 = d2 - (1 if c2[b] == 1 else 0) + (0 if a in c2 else 1)
            if a == b:
                if d1 == d2:
                    return True
                continue
            if n1 == n2:
                return True
    return False
`;

const SIMILAR = [
  { number: 859, title: 'Buddy Strings', relation: 'similar_to', pattern: 'one swap between positions to reach a target property' },
  { number: 1790, title: 'Check if One String Swap Can Make Strings Equal', relation: 'similar_to', pattern: 'test whether a single swap fixes the strings' },
];

export const template = {
  category: 'Hashing',
  pattern: 'Pair-swap check on frequency tables',
  templateName: 'swap-distinct-balance',
  title: 'Can one swap make two words have the same number of distinct letters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of swaps', text: 'Extend the pair test to two swaps only when the rule allows two.' },
    { name: 'Alphabet', text: 'With a fixed alphabet, arrays of counts replace the dictionaries.' },
    { name: 'Equal case', text: 'Handle the same letter on both sides separately, as above.' },
  ],
  patterns: [
    { name: 'Frequency tables', text: 'Distinct counts come from the frequency tables, built once.' },
    { name: 'Test each pair', text: 'Only the letters in the two words can change the count, so the pairs are small.' },
    { name: 'Single-letter edge', text: 'A letter that appears once disappears from its word when moved, which changes the count.' },
  ],
};
