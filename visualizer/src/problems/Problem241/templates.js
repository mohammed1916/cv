// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is divide at each operator: choose the last operator, solve the left and right parts, then combine every pair of results.

const SIMILAR = [
  { number: 95, title: 'Unique Binary Search Trees II', relation: 'similar_to', pattern: 'split a range at each root choice and combine the results of both sides' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'build all valid shapes by choosing where the split falls' },
  { number: 1106, title: 'Parsing A Boolean Expression', relation: 'variation_of', pattern: 'evaluate a sub-expression, then combine it with its neighbour under an operator' },
];

const CODE = `class Solution:
    def diffWaysToCompute(self, expression: str) -> List[int]:
        memo = {}
        def solve(text):
            if text in memo:
                return memo[text]
            if text.isdigit():
                return [int(text)]
            values = []
            for i, ch in enumerate(text):
                if ch in "+-*":
                    for a in solve(text[:i]):
                        for b in solve(text[i + 1:]):
                            values.append(a + b if ch == "+" else a - b if ch == "-" else a * b)
            memo[text] = values
            return values
        return solve(expression)
`;

export const template = {
  category: 'Divide and conquer',
  pattern: 'Split at each operator and combine every pair of results',
  templateName: 'split-at-operator',
  title: 'Different ways to add parentheses',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Only the minimum or maximum', text: 'Keep one best value per range instead of the full list, and combine only the best pairs.' },
    { name: 'New operator', text: 'Add an operator with its own rule; the split and combine steps stay the same.' },
    { name: 'Count instead of list', text: 'Store the number of distinct results per range when only the count is asked.' },
  ],
  patterns: [
    { name: 'The last operator decides the split', text: 'Each grouping is a choice of which operator is applied last, so every choice is tried once.' },
    { name: 'Memo by range', text: 'The same sub-expression appears in many splits, so its list of values is stored and reused.' },
  ],
};
