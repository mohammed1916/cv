// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stack matching method: push each opener, and each closer must match the stack top, which is then popped.

const SIMILAR = [
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'variation_of', pattern: 'track unmatched openers and closers with a counter instead of storing them' },
  { number: 1021, title: 'Remove Outermost Parentheses', relation: 'similar_to', pattern: 'a depth counter tells which brackets sit at the outermost level' },
  { number: 1614, title: 'Maximum Nesting Depth of the Parentheses', relation: 'similar_to', pattern: 'the depth of open brackets at each position, tracked as a running count' },
  { number: 1963, title: 'Minimum Number of Swaps to Make the String Balanced', relation: 'prerequisite_for', pattern: 'a balance count over the brackets, the same idea as matching openers with closers' },
];

const CODE = `def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for char in s:
        if char in pairs:
            if not stack or stack[-1] != pairs[char]:
                return False
            stack.pop()
        else:
            stack.append(char)
    return len(stack) == 0
`;

export const template = {
  category: 'Stack',
  pattern: 'Matching with a stack',
  templateName: 'stack-matching-pairs',
  title: 'Valid parentheses',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Bracket types', text: 'Add or remove pairs by extending the lookup table; the matching logic stays the same.' },
    { name: 'Wildcards or relaxed rules', text: 'A character that may stand for any bracket needs a different decision, because one closer no longer has a single expected opener.' },
    { name: 'Counting instead of checking', text: 'If only the number of fixes is asked, a running balance can replace the stack.' },
  ],
  patterns: [
    { name: 'Most recent opener first', text: 'A closer can only pair with the newest unmatched opener, so a stack gives the right order.' },
    { name: 'Check then pop', text: 'Test the stack top before removing it. An empty stack on a closer is an immediate failure.' },
    { name: 'Leftover openers', text: 'Openers that are still on the stack at the end are unmatched, so the string is invalid even when no closer failed.' },
  ],
};
