// Template data for the 3983 "Template" stage. The template is the per-position two-pointer
// method: for each position r of s, match the prefix greedily from the left and the suffix
// greedily from the right, then check that one free letter of t lies between them.
// The code was verified against the reference Python on every pair of strings over {a, b}
// up to length 6 (see the report).

const SIMILAR = [
  { number: 392, title: 'Is Subsequence', relation: 'variation_of', pattern: 'greedy left-to-right subsequence match' },
  { number: 792, title: 'Number of Matching Subsequences', relation: 'similar_to', pattern: 'greedy matching of many strings against one string' },
  { number: 1055, title: 'Shortest Way to Form String', relation: 'similar_to', pattern: 'greedy subsequence matching with restarts' },
  { number: 2486, title: 'Append Characters to String to Make Subsequence', relation: 'similar_to', pattern: 'greedy prefix match, count the unmatched rest' },
  { number: 727, title: 'Minimum Window Subsequence', relation: 'similar_to', pattern: 'greedy match from left, then backtrack from the right' },
];

const CODE = `def can_make_subsequence(s, t):
    n, m = len(s), len(t)
    if n > m:                             # length check: s cannot fit
        return False
    for r in range(n):                    # try each position r as the replaced letter
        a = 0                             # next free index of t for the prefix
        prefix_ok = True
        for k in range(r):                # prefix s[0..r-1], greedy from the left
            while a < m and t[a] != s[k]:
                a += 1
            if a == m:
                prefix_ok = False
                break
            a += 1
        if not prefix_ok:                 # a longer prefix cannot fit either
            return False
        b = m - 1                         # last index of t usable by the suffix
        suffix_ok = True
        for k in range(n - 1, r, -1):     # suffix s[r+1..], greedy from the right
            while b >= 0 and t[b] != s[k]:
                b -= 1
            if b < 0:
                suffix_ok = False
                break
            b -= 1
        if suffix_ok and a <= b:          # one free letter of t sits between them
            return True
    return False`;

const CHANGES = [
  { name: 'The replaced letter', text: 'The loop over r tries every position of s as the one replaced. A problem that allows deleting one letter instead changes the test a <= b into a check that the suffix can start right after the prefix.' },
  { name: 'The match rule', text: 'The while loops compare t[index] with the letter of s. Problems that match a different relation (case-insensitive, a wildcard letter) change only that comparison.' },
  { name: 'The count of replacements', text: 'This template allows exactly one replacement. Allowing k replacements needs a different state (a count of mismatches per position) and is not this template.' },
  { name: 'The early return', text: 'The length check and the prefix failure both return False. Problems that always have an answer, or return a count, change these returns.' },
];

const PATTERNS = [
  { name: 'Common for loop', text: 'for r in range(n) tries one candidate per index. Inner loops scan t once with a pointer that never moves backwards, so each candidate costs O(m).' },
  { name: 'Recursive call', text: 'The same search can be written as a recursion over the index of s with the pointer passed as an argument, for example solve(k + 1, a). The template stays iterative, and the recursive form is described only.' },
  { name: 'Index checks (i + 1, i - 1)', text: 'The suffix loop reads s[k] with k going down to r + 1, so the next letter is k - 1 and the bound is k > r. Before reading t[b], check b >= 0, and before t[a], check a < m. The pointer moves are the only places an index can go out of range.' },
  { name: 'Null checks', text: 'If s is empty (n = 0) the loop never runs and the template returns False from the final line. An empty t with a non-empty s fails the length check. Check these before any indexing.' },
  { name: 'Fallback', text: 'If the prefix cannot be matched for position r, the template returns False, because a longer prefix cannot be matched either. If the suffix fails or no free letter fits, it moves on to the next position r.' },
];

export const template = {
  category: 'Two pointers',
  pattern: 'Prefix and suffix matching',
  templateName: 'prefix-suffix-two-pointers',
  title: 'Subsequence after one replacement',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: CHANGES,
  patterns: PATTERNS,
};
