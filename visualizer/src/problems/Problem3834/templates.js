// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses a stack, merging the top element with the next one whenever they are equal.

const SIMILAR = [
  { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'stack that cancels or merges adjacent equal items' },
];

const CODE = `def merge_adjacent_equal(nums):
    stack = []
    for x in nums:
        if stack and stack[-1] == x:
            stack[-1] *= 2           # merged value replaces the pair
            while len(stack) >= 2 and stack[-2] == stack[-1]:
                top = stack.pop()
                stack[-1] *= 2
        else:
            stack.append(x)
    return stack
`;

export const template = {
  category: 'Stack',
  pattern: 'Merge into the top',
  templateName: 'stack-merge-equal',
  title: 'Merge adjacent equal elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Merge rule', text: 'Change how two equal values combine to the rule in the statement.' },
    { name: 'Chains', text: 'Keep the cascade loop so merged values can merge again.' },
  ],
  patterns: [
    { name: 'Stack top', text: 'Only the top of the stack can merge with the next value.' },
    { name: 'Cascade', text: 'A merge can create a new equal pair below it, so check again.' },
  ],
};
