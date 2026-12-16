// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a stack of pairs: merge equal neighbours into their product, and check whether the final length is minimal.

const SIMILAR = [
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'stack-style merge of neighbours' },
  { number: 2226, title: 'Maximum Candies Allocated to K Children', relation: 'similar_to', pattern: 'greedy merging with a stored result' },
];

const CODE = `def min_final_length(nums, k):
    stack = []
    for x in nums:
        stack.append(x)
        # merge the top two when their product stays within the limit
        while len(stack) >= 2 and stack[-1] * stack[-2] <= k:
            b = stack.pop()
            a = stack.pop()
            stack.append(a * b)
    return len(stack)
`;

export const template = {
  category: 'Stacks',
  pattern: 'Stack merge of neighbours',
  templateName: 'stack-merge-product',
  title: 'Minimizing array after replacing pairs with their product',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Merge rule', text: 'Change the condition that allows two neighbours to merge.' },
    { name: 'Limit', text: 'Change k, which sets the merge threshold.' },
  ],
  patterns: [
    { name: 'Merge on the stack', text: 'The newest value merges with the one below it when allowed.' },
    { name: 'Repeat until stuck', text: 'Keep merging while the top pair still qualifies.' },
  ],
};
