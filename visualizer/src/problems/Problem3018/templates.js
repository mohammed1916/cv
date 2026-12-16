// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy subsequence match: remove items in order while the remaining pattern is still a subsequence.

const SIMILAR = [
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'two-pointer subsequence test' },
];

const CODE = `def max_removals(source, pattern, targets):
    removed = set()
    def is_subsequence(removed_set):
        j = 0
        for i, ch in enumerate(source):
            if i in removed_set:
                continue
            if j < len(pattern) and ch == pattern[j]:
                j += 1
        return j == len(pattern)
    count = 0
    for t in targets:                     # try removals in the given order
        removed.add(t)
        if is_subsequence(removed):
            count += 1
        else:
            removed.discard(t)
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Greedy removals with a subsequence test',
  templateName: 'greedy-removal-subsequence',
  title: 'Maximum number of removal queries',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Check', text: 'Replace the subsequence test with the condition the statement uses.' },
    { name: 'Order', text: 'Change the order the queries are tried when the input is not sorted.' },
  ],
  patterns: [
    { name: 'Try then undo', text: 'Accept a removal only when the constraint still holds, else undo it.' },
    { name: 'Subsequence scan', text: 'One pointer over the pattern is enough to test a subsequence.' },
  ],
};
