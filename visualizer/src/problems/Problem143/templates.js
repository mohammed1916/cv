// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the three-step linked-list rearrangement: find the middle with two pointers,
// reverse the second half, then weave the two halves together.

const SIMILAR = [
  { number: 234, title: 'Palindrome Linked List', relation: 'variation_of', pattern: 'find the middle, reverse the second half, then compare the halves instead of weaving them' },
  { number: 206, title: 'Reverse Linked List', relation: 'similar_to', pattern: 'the in-place reversal of the second half is this problem on a smaller list' },
  { number: 876, title: 'Middle of the Linked List', relation: 'similar_to', pattern: 'a slow and fast pointer pair locates the middle in one pass' },
];

const CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next


def reorder_list(head):
    if head is None or head.next is None:
        return head
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    second = slow.next
    slow.next = None
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    first, back = head, prev
    while back:
        first_next, back_next = first.next, back.next
        first.next = back
        back.next = first_next
        first, back = first_next, back_next
    return head
`;

export const template = {
  category: 'Linked List',
  pattern: 'Split, reverse, then interleave',
  templateName: 'split-reverse-weave',
  title: 'Reorder list',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output order', text: 'Change which node is taken first from each half, or the interleave rule, and the weave loop changes while the split and reversal stay the same.' },
    { name: 'Compare instead of weave', text: 'Keep the reversed second half and walk both halves in step to test a property such as palindrome, rather than relinking them.' },
    { name: 'Odd length', text: 'Decide whether the middle node belongs to the front half; the pointer stop condition sets that choice and the weave handles the leftover node.' },
  ],
  patterns: [
    { name: 'Fast pointer sets the split', text: 'A fast pointer moving two steps for each slow step places the slow pointer at the end of the first half in one pass.' },
    { name: 'Reverse in place', text: 'Reversing the second half by relinking each node to the previous one avoids extra storage for its values.' },
    { name: 'Cut before relinking', text: 'Setting the end of the first half to empty before the weave prevents the two halves from becoming a single cycle.' },
  ],
};
