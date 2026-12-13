// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the iterative three-pointer reversal: walk the list once, rewiring each node to the node before it.

const SIMILAR = [
  { number: 92, title: 'Reverse Linked List II', relation: 'variation_of', pattern: 'reverse only a window of the list, so the same rewiring runs between two saved boundary nodes' },
  { number: 234, title: 'Palindrome Linked List', relation: 'similar_to', pattern: 'reverse the second half in place, then compare it with the first half' },
  { number: 25, title: 'Reverse Nodes in k-Group', relation: 'similar_to', pattern: 'apply the reversal to each group of k nodes and reconnect the groups' },
];

const CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


class Solution:
    def reverseList(self, head: ListNode) -> ListNode:
        prev = None
        curr = head
        while curr:
            nxt = curr.next
            curr.next = prev
            prev = curr
            curr = nxt
        return prev
`;

export const template = {
  category: 'Linked List',
  pattern: 'Three-pointer in-place reversal',
  templateName: 'three-pointer-reverse',
  title: 'Reverse linked list',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Partial range', text: 'Reverse only the nodes between two positions by saving the node before the range and the node after it, then reconnecting both ends.' },
    { name: 'Group size', text: 'Run the same reversal on fixed-size groups, and link each reversed group\'s tail to the head of the next group.' },
    { name: 'Return value', text: 'Return the new head, a list of values in the new order, or a check on the reversed result; the rewiring loop stays the same.' },
  ],
  patterns: [
    { name: 'Save before overwrite', text: 'Store curr.next before changing it, because rewiring the pointer would otherwise lose the rest of the list.' },
    { name: 'Reverse the link, not the nodes', text: 'Only the next pointers change; the node values stay where they are, so the reversal costs constant extra space.' },
    { name: 'Prefix grows at the front', text: 'After each step prev heads the reversed prefix, and the loop ends when curr is None, leaving prev as the new head.' },
  ],
};
