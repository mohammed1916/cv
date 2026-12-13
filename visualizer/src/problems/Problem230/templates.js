// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the in-order walk with a counter: a BST yields its values in sorted order, so stop at the k-th one.

const SIMILAR = [
  { number: 173, title: 'Binary Search Tree Iterator', relation: 'variation_of', pattern: 'the same in-order walk, paused between values so the caller can step through them' },
  { number: 98, title: 'Validate Binary Search Tree', relation: 'similar_to', pattern: 'an in-order walk checks that each value is larger than the one before it' },
  { number: 530, title: 'Minimum Absolute Difference in BST', relation: 'similar_to', pattern: 'adjacent values in the in-order sequence give the answer' },
];

const CODE = `def kth_smallest(root, k):
    count = 0
    answer = None

    def inorder(node):
        nonlocal count, answer
        if node is None or answer is not None:
            return
        inorder(node.left)
        if answer is not None:
            return
        count += 1
        if count == k:
            answer = node.val
            return
        inorder(node.right)

    inorder(root)
    return answer
`;

export const template = {
  category: 'Binary Search Tree',
  pattern: 'In-order walk with a counter',
  templateName: 'inorder-kth-counter',
  title: 'Kth smallest element in a BST',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Which rank', text: 'Change k to the largest-rank or a range of ranks; the walk stays the same and only the stopping rule changes.' },
    { name: 'Early exit', text: 'Once the answer is set, every remaining call returns at once, so the walk stops without visiting the rest of the tree.' },
    { name: 'Iterative walk', text: 'Replace the recursion with an explicit stack that goes left as far as it can, then visits and turns right; the counter logic is unchanged.' },
  ],
  patterns: [
    { name: 'Sorted by structure', text: 'The in-order order of a BST is ascending, so the tree shape alone gives the sorted sequence without sorting.' },
    { name: 'Count as you visit', text: 'Each visited node increments the counter once, so the k-th visit is the answer.' },
    { name: 'Stop when done', text: 'Setting the answer and returning early prevents work on subtrees that can no longer change the result.' },
  ],
};
