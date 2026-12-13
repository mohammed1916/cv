// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the cut-and-recurse backtracking method: at each start index, try every end index that gives a valid piece, recurse on the rest, then undo the choice.

const SIMILAR = [
  { number: 132, title: 'Palindrome Partitioning II', relation: 'variation_of', pattern: 'same cuts, but the goal is the fewest cuts, so a DP table replaces full enumeration' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'at each position choose to take or skip, then recurse and undo the choice' },
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'build one answer at a time, recurse, and pop the last choice to try the next one' },
];

const CODE = `def partition(s):
    result = []
    path = []

    def backtrack(start):
        if start == len(s):
            result.append(list(path))
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                path.append(piece)
                backtrack(end)
                path.pop()

    backtrack(0)
    return result
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Choose a valid cut, recurse on the remaining suffix, then undo',
  templateName: 'cut-and-recurse-backtracking',
  title: 'Palindrome partitioning',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Validity test', text: 'Replace the palindrome check with another rule for a piece, such as a dictionary lookup or a length limit; the cut and recurse structure stays the same.' },
    { name: 'Objective', text: 'Return only the count or the minimum number of cuts instead of every partition; a DP table over prefixes can then replace the enumeration.' },
    { name: 'Output shape', text: 'Store the path as a copy when a result is recorded, so later pops do not change stored answers.' },
  ],
  patterns: [
    { name: 'Choose, recurse, undo', text: 'Each valid piece is appended before the recursive call and removed afterwards, so one shared path serves every branch.' },
    { name: 'Prefix decides the suffix', text: 'Once a piece is fixed, the rest of the problem is the same problem on a shorter suffix, which is why recursion on the start index is enough.' },
    { name: 'Check the piece before going deeper', text: 'Invalid pieces are skipped in the loop before any call is made, so the search never enters a branch that cannot succeed.' },
  ],
};
