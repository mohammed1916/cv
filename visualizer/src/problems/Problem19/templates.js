// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the fixed-gap two-pointer method: a dummy head, a gap of n+1 nodes, then both pointers move together.

const SIMILAR = [
  { number: 876, title: 'Middle of the Linked List', relation: 'similar_to', pattern: 'slow and fast pointers, where fast moving twice as quickly finds the middle' },
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'slow and fast pointers meet only when the walk loops' },
  { number: 2095, title: 'Delete the Middle Node of a Linked List', relation: 'variation_of', pattern: 'a fast/slow walk locates the node before the one to delete' },
];

const CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def remove_nth_from_end(head, n):
    dummy = ListNode(0, head)
    fast = slow = dummy
    for _ in range(n + 1):
        fast = fast.next
    while fast:
        fast = fast.next
        slow = slow.next
    slow.next = slow.next.next
    return dummy.next
`;

export const template = {
  category: 'Linked List',
  pattern: 'Two pointers with a fixed gap',
  templateName: 'fixed-gap-two-pointers',
  title: 'Remove the nth node from the end',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance from the end', text: 'Change the gap: the lead pointer moves n+1 steps so that the trailing pointer stops one node before the target.' },
    { name: 'Deleting the head', text: 'A dummy node in front of the head makes removing the first node the same operation as removing any other node.' },
    { name: 'Single pass', text: 'Only one walk over the list is needed, because the gap replaces counting the length.' },
  ],
  patterns: [
    { name: 'Fixed gap', text: 'Once the lead pointer is n+1 nodes ahead, moving both pointers together keeps that gap until the lead reaches the end.' },
    { name: 'Predecessor pointer', text: 'Stop on the node before the target so that one assignment, slow.next = slow.next.next, unlinks it.' },
    { name: 'Dummy head', text: 'Start both pointers on a sentinel node in front of the head, so the predecessor always exists.' },
  ],
};
