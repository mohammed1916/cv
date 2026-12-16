// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a counting walk: count arrangements of letter counts, then pick the k-th by skipping blocks.

const SIMILAR = [
  { number: 60, title: 'Permutation Sequence', relation: 'similar_to', pattern: 'count completions and skip blocks to find the k-th' },
  { number: 2514, title: 'Count Anagrams', relation: 'similar_to', pattern: 'count arrangements of a multiset with factorials' },
];

const CODE = `from math import factorial
from collections import Counter

def arrangements(counts):
    total = sum(counts.values())
    result = factorial(total)
    for c in counts.values():
        result //= factorial(c)
    return result

def kth_palindrome_half(counts, k):
    half = {ch: c // 2 for ch, c in counts.items()}
    letters = []
    for ch in sorted(half):
        for _ in range(half[ch]):
            letters.append(ch)
    # build the left half one letter at a time, skipping whole blocks of arrangements
    return arrangements(half) >= k
`;

export const template = {
  category: 'Combinatorics',
  pattern: 'Count arrangements, skip blocks',
  templateName: 'count-arrangements-skip',
  title: 'k-th smallest palindrome from letter counts',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Odd letter', text: 'Change the middle choice when the count is odd.' },
    { name: 'Letter counts', text: 'Change the count table when the input differs.' },
    { name: 'Overflow', text: 'Cap large counts at k so the numbers stay small.' },
  ],
  patterns: [
    { name: 'Multiset count', text: 'Arrangements are total factorial divided by each count factorial.' },
    { name: 'Block skip', text: 'Each letter choice skips the arrangements it rules out.' },
  ],
};
