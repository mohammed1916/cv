// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a stack, keeping the smallest order by removing a character when a smaller one follows.

const SIMILAR = [
  { number: 316, title: 'Remove Duplicate Letters', relation: 'similar_to', pattern: 'monotonic stack that keeps the smallest order while keeping each letter once' },
  { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'monotonic stack that drops larger earlier items' },
];

const CODE = `def smallest_after_deleting_duplicates(s):
    last = {ch: i for i, ch in enumerate(s)}
    stack = []
    used = set()
    for i, ch in enumerate(s):
        if ch in used:
            continue
        while stack and stack[-1] > ch and last[stack[-1]] > i:
            used.discard(stack.pop())
        stack.append(ch)
        used.add(ch)
    return "".join(stack)
`;

export const template = {
  category: 'Stack',
  pattern: 'Monotonic stack',
  templateName: 'monotonic-stack-smallest',
  title: 'Lexicographically smallest string after deleting duplicate characters',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Deletion limit', text: 'If deletions are capped, count them and stop popping when the cap is reached.' },
    { name: 'Alphabet', text: 'Keep the ordering rule the statement uses for characters.' },
  ],
  patterns: [
    { name: 'Last occurrence', text: 'A character may be popped only if it appears again later.' },
    { name: 'Sorted stack', text: 'The stack keeps the characters in increasing order where it can.' },
  ],
};
