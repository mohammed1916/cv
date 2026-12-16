// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template builds palindromes from the first half: arrangements of the half are tried in sorted order until one passes the target.

const SIMILAR = [
  { number: 31, title: 'Next Permutation', relation: 'similar_to', pattern: 'find the next arrangement in lexicographic order' },
  { number: 266, title: 'Palindrome Permutation', relation: 'similar_to', pattern: 'letter counts decide which palindromes exist' },
];

const CODE = `from collections import Counter
from itertools import permutations

def smallest_palindrome_above(s, target):
    counts = Counter(s)
    odd = [c for c, n in counts.items() if n % 2]
    if len(odd) > 1:
        return ""                        # no palindrome can be built
    half = "".join(sorted(c * (n // 2) for c, n in counts.items()))
    for arrangement in sorted(set(permutations(half))):
        first = "".join(arrangement)
        mid = odd[0] if odd else ""
        candidate = first + mid + first[::-1]
        if candidate > target:
            return candidate
    return ""
`;

export const template = {
  category: 'Strings',
  pattern: 'Palindromes from half arrangements',
  templateName: 'palindrome-half-arrangement',
  title: 'Lexicographically smallest palindromic permutation greater than target',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Order', text: 'Change the comparison when the answer must be the largest smaller string.' },
    { name: 'Odd letter', text: 'Place the single odd letter in the middle; more than one odd letter means no palindrome.' },
  ],
  patterns: [
    { name: 'Half decides all', text: 'The first half fixes the whole palindrome, so only halves are arranged.' },
    { name: 'First greater', text: 'Arrangements are tried in sorted order, so the first one above the target is the smallest.' },
  ],
};
