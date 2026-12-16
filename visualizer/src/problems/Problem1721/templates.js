// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer gap: find the k-th node from each end, then swap their values.

const SIMILAR = [
  { number: 19, title: 'Remove Nth Node From End of List', relation: 'similar_to', pattern: 'a fast pointer leads by a fixed gap, so the slow pointer lands on the target' },
  { number: 24, title: 'Swap Nodes in Pairs', relation: 'similar_to', pattern: 'rewire or swap values on a linked list in one pass' },
];

const CODE = `def swap_kth_from_ends(head, k):
    first = head
    for _ in range(k - 1):            # k-th node from the front
        first = first.next
    tail, second = first, head
    while tail.next is not None:      # advance together; second ends at k-th from the back
        tail = tail.next
        second = second.next
    first.val, second.val = second.val, first.val
    return head
`;

export const template = {
  category: 'Linked List',
  pattern: 'Fixed gap between two pointers',
  templateName: 'kth-from-ends-swap',
  title: 'Swap the k-th node from the front and from the back',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Which node', text: 'Find one pointer at k from the front and the other by walking to the end, as above.' },
    { name: 'Swap nodes not values', text: 'When the node identities matter, relink the neighbours instead of swapping values.' },
    { name: 'Adjacent or equal', text: 'If the two positions meet or are adjacent, the swap is a no-op or needs the links, so check first.' },
  ],
  patterns: [
    { name: 'Gap pointer', text: 'Moving one pointer ahead first makes the second land on the right node in the same pass.' },
    { name: 'Value swap', text: 'Swapping values is enough when nodes are not referred to elsewhere.' },
    { name: 'One pass', text: 'The whole answer takes one walk to the end plus a walk to k.' },
  ],
};
