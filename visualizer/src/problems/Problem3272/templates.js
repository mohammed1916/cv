// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit-count check: build the candidate numbers from a multiset of digits and test each one.

export const template = {
  category: 'Counting',
  pattern: 'Count multisets that pass a digit test',
  templateName: 'digit-multiset-count',
  title: 'Find the count of good integers',
  similarProblems: [
    { number: 1234, title: 'Replace the Substring for Balanced String', relation: 'similar_to', pattern: 'count letters and test the counts' },
    { number: 1625, title: 'Lexicographically Smallest String After Applying Operations', relation: 'similar_to', pattern: 'enumerate digit arrangements under a rule' },
  ],
  code: `from collections import Counter
from itertools import permutations

def count_good(n, k):
    # a number is good when its digits, sorted, form a multiset that can be rearranged into a palindrome with k divisibility
    seen = set()
    for digits in permutations(range(10), n):
        if digits[0] == 0:
            continue
        value = int("".join(map(str, digits)))
        if value % k == 0:
            seen.add(tuple(sorted(Counter(map(str, digits)).items())))
    return len(seen)
`,
  commonChanges: [
    { name: 'Length', text: 'Change n; the multiset enumeration stays the same.' },
    { name: 'Divisor', text: 'Change k in the divisibility test only.' },
  ],
  patterns: [
    { name: 'Multiset key', text: 'Count distinct digit multisets, not individual numbers.' },
  ],
};
