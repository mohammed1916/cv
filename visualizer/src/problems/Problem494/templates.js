// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sign-choice search: each value takes a + or - sign, and the search counts the full assignments that reach the target.

const SIMILAR = [
  { number: 282, title: 'Expression Add Operators', relation: 'variation_of', pattern: 'the same branch-per-element search, but each choice also builds an expression string' },
  { number: 416, title: 'Partition Equal Subset Sum', relation: 'similar_to', pattern: 'reduce the signed-sum question to a subset sum over the same values' },
  { number: 78, title: 'Subsets', relation: 'similar_to', pattern: 'every element is either taken or skipped, so the search tree has two branches per element' },
];

const CODE = `def find_target_sum_ways(nums, target):
    count = 0

    def dfs(i, total):
        nonlocal count
        if i == len(nums):
            if total == target:
                count += 1
            return
        dfs(i + 1, total + nums[i])
        dfs(i + 1, total - nums[i])

    dfs(0, 0)
    return count
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Two-way choice per element, counted at the leaves',
  templateName: 'sign-choice-search',
  title: 'Target sum',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Choice set', text: 'Change the two branches (plus or minus, take or skip, add an operator) and the leaf test stays the same.' },
    { name: 'Leaf test', text: 'Count a leaf when the running total matches the goal, or record the chosen pattern when the problem asks for the patterns themselves.' },
    { name: 'Memoization', text: 'When the same (index, total) pair repeats, cache the count for that pair; this turns the exponential tree into a table over the reachable totals.' },
  ],
  patterns: [
    { name: 'Explore then backtrack', text: 'Each branch is followed to the end before the other sign is tried, so every assignment is visited exactly once.' },
    { name: 'Decide one element at a time', text: 'The recursion fixes the sign of the current element and passes the updated total down, so no sign list has to be rebuilt.' },
    { name: 'Count at the boundary', text: 'The base case runs only after every element has a sign, which makes the leaf the single place where a pattern is counted.' },
  ],
};
