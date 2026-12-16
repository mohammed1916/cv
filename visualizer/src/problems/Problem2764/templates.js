// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the stack check on a preorder: each new node must hang from a node still on the open path.

const SIMILAR = [
  { number: 255, title: 'Verify Preorder Sequence in Binary Search Tree', relation: 'similar_to', pattern: 'stack that pops until the parent is on top' },
  { number: 331, title: 'Verify Preorder Serialization of a Binary Tree', relation: 'similar_to', pattern: 'validate a preorder listing while tracking the open path' },
];

const CODE = `def is_preorder_of_tree(pairs):
    if pairs[0][1] != -1:
        return False
    stack = [pairs[0][0]]               # the open path from the root
    child_count = {}
    for node, parent in pairs[1:]:
        while stack and stack[-1] != parent:
            stack.pop()                 # close finished branches
        if not stack:
            return False
        child_count[parent] = child_count.get(parent, 0) + 1
        if child_count[parent] > 2:
            return False
        stack.append(node)
    return True
`;

export const template = {
  category: 'Trees',
  pattern: 'Open path stack for preorder checks',
  templateName: 'preorder-open-path',
  title: 'Check that a node list can be a preorder of a binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Branching', text: 'Change the child limit for trees with more children per node.' },
    { name: 'Search tree rule', text: 'Add a value range check per node for a search tree.' },
    { name: 'Input order', text: 'Check the root rule first, since an invalid root decides the answer.' },
  ],
  patterns: [
    { name: 'Path is a stack', text: 'The stack holds the chain of open ancestors.' },
    { name: 'Pop to the parent', text: 'Closing finished branches means popping until the parent is found.' },
    { name: 'Count per parent', text: 'A parent that takes too many children fails the check.' },
  ],
};
