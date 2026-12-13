// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is prefix backtracking: grow one partial answer, and only take a step the counters allow.

const SIMILAR = [
  { number: 301, title: 'Remove Invalid Parentheses', relation: 'variation_of', pattern: 'the same bracket balance rule, but the search removes characters instead of adding them' },
  { number: 17, title: 'Letter Combinations of a Phone Number', relation: 'similar_to', pattern: 'build each answer one position at a time and backtrack after each branch' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'each prefix is a valid answer, and every branch extends the current partial result' },
];

const CODE = `def generate_parenthesis(n):
    result = []
    def backtrack(current, open_count, close_count):
        if len(current) == 2 * n:
            result.append(current)
            return
        if open_count < n:
            backtrack(current + '(', open_count + 1, close_count)
        if close_count < open_count:
            backtrack(current + ')', open_count, close_count + 1)
    backtrack('', 0, 0)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Grow a prefix under counting limits',
  templateName: 'prefix-backtracking',
  title: 'Generate parentheses',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bracket types', text: 'With several bracket kinds, keep one counter per kind and check each kind against its own rule before a step.' },
    { name: 'Length or count target', text: 'Change the stopping test to a different length or to a required total; the recursion and the pruning stay the same.' },
    { name: 'Collect or count', text: 'Append each finished prefix to a list for the full answer, or only increment a counter when just the number of answers is asked.' },
  ],
  patterns: [
    { name: 'Prune before recursing', text: 'A step is taken only when the counters still allow it, so no branch that cannot finish is explored.' },
    { name: 'Counters describe the state', text: 'The openers and closers used so far are enough to decide every legal next character, so the prefix alone is not inspected.' },
    { name: 'Stop at full length', text: 'When the prefix reaches its target length it is a complete answer, and the call returns without extending it.' },
  ],
};
