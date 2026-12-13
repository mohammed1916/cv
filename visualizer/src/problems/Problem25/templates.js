// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the in-place group reversal: a dummy head, a probe that checks whether a full group remains, then a local reversal and a splice.

const SIMILAR = [
  { number: 206, title: 'Reverse Linked List', relation: 'variation_of', pattern: 'the same single-link reversal, applied to the whole list instead of one group' },
  { number: 24, title: 'Swap Nodes in Pairs', relation: 'similar_to', pattern: 'groups of size two are reversed and spliced back in the same way' },
  { number: 92, title: 'Reverse Linked List II', relation: 'similar_to', pattern: 'reverse only a range, using a predecessor node to reconnect the ends' },
];

const CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_k_group(head, k):
    dummy = ListNode(0, head)
    group_prev = dummy
    while True:
        kth = group_prev
        for _ in range(k):
            kth = kth.next
            if kth is None:
                return dummy.next
        group_next = kth.next
        first = group_prev.next
        prev, curr = group_next, first
        while curr is not group_next:
            tmp = curr.next
            curr.next = prev
            prev = curr
            curr = tmp
        group_prev.next = kth
        group_prev = first
`;

export const template = {
  category: 'Linked List',
  pattern: 'Reverse each full group in place with a dummy head',
  templateName: 'k-group-reversal',
  title: 'Reverse nodes in k-group',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group size rule', text: 'Change how a group is sized, such as reversing alternating groups or stopping at a fixed count, by changing only the probe that finds the group end.' },
    { name: 'Partial tail', text: 'When a short final group must also be reversed, replace the early return with a reversal of whatever nodes remain.' },
    { name: 'Return value', text: 'Return the new head from dummy.next, or the list values as an array, without changing the reversal itself.' },
  ],
  patterns: [
    { name: 'Dummy before the head', text: 'A dummy node gives the first group a predecessor, so every group is spliced by the same rule.' },
    { name: 'Probe before changing', text: 'The group end is found before any pointer changes, so an incomplete group is left exactly as it was.' },
    { name: 'Remember the boundary', text: 'The node after the group is saved first, so the reversal knows where to stop and the splice knows where to reconnect.' },
  ],
};
