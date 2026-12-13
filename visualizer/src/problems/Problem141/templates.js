// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer method: a slow pointer moves one node per round and a fast pointer moves two; if the fast pointer ever meets the slow one, the list loops.

const SIMILAR = [
  { number: 142, title: 'Linked List Cycle II', relation: 'variation_of', pattern: 'same fast and slow pointers, but after they meet a second pointer finds where the loop starts' },
  { number: 876, title: 'Middle of the Linked List', relation: 'similar_to', pattern: 'a fast pointer moving two steps locates the midpoint when the slow pointer is at one step' },
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'the sequence of values is treated as a linked list, and fast and slow pointers detect its repeat' },
];

const CODE = `def hasCycle(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
`;

export const template = {
  category: 'Linked List',
  pattern: 'Fast and slow pointers meet inside a loop',
  templateName: 'two-pointer-cycle-detection',
  title: 'Linked list cycle',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Stop condition', text: 'Change what counts as the end of the walk, such as reaching a target value or a fixed number of steps, while the two-speed movement stays the same.' },
    { name: 'Return the entry point', text: 'After the pointers meet, reset one pointer to the head and advance both one node at a time; where they meet again is the first node of the loop.' },
    { name: 'Other sequences', text: 'Apply the same idea to any function that maps a value to the next value, such as digit-square sums, and treat the repeat as the cycle.' },
  ],
  patterns: [
    { name: 'Two speeds', text: 'The fast pointer gains one node on the slow pointer each round, so inside a loop the gap closes and they must meet.' },
    { name: 'Check before advancing', text: 'The loop tests that fast and the node after it both exist before moving two steps, so the walk never reads past the end.' },
    { name: 'No extra memory', text: 'Only two references are kept, so the cycle check runs in constant extra space instead of storing every visited node.' },
  ],
};
