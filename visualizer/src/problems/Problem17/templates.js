// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is backtracking over a choice per position: append a choice, recurse, then undo it.

const SIMILAR = [
  { number: 39, title: 'Combination Sum', relation: 'similar_to', pattern: 'build a path one choice at a time, then pop the choice to try the next' },
  { number: 22, title: 'Generate Parentheses', relation: 'similar_to', pattern: 'grow a string with a placement rule, recording it when the length target is reached' },
  { number: 77, title: 'Combinations', relation: 'variation_of', pattern: 'choose k items from a range with backtracking and an undo step' },
];

const CODE = `def letter_combinations(digits):
    if not digits:
        return []
    keypad = {'2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
              '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'}
    result = []
    path = []
    def backtrack(i):
        if i == len(digits):
            result.append(''.join(path))
            return
        for letter in keypad[digits[i]]:
            path.append(letter)
            backtrack(i + 1)
            path.pop()
    backtrack(0)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Choose, recurse, undo',
  templateName: 'keypad-backtracking',
  title: 'Letter combinations of a phone number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Choice set', text: 'Each position draws from its own set of options, such as a keypad letter list; the loop body stays the same.' },
    { name: 'Length target', text: 'Record the path when it reaches the required length, and return early for an empty input.' },
    { name: 'Pruning', text: 'Skip a branch as soon as it cannot lead to a valid result, which keeps the search small.' },
  ],
  patterns: [
    { name: 'Undo after recursion', text: 'Pop the letter after the recursive call so the shared path is correct for the next choice.' },
    { name: 'Record at the leaf', text: 'Each complete path is one answer, so it is copied out only when the depth equals the digit count.' },
    { name: 'Fixed branching', text: 'Every position has at most four choices here, so the search size is bounded by the input length.' },
  ],
};
