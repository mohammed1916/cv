// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count every value in one pass, then rebuild the list with the values that appear once.

const SIMILAR = [
  { number: 82, title: 'Remove Duplicates from Sorted List II', relation: 'variation_of', pattern: 'drop every node that repeats' },
  { number: 83, title: 'Remove Duplicates from Sorted List', relation: 'similar_to', pattern: 'skip repeated neighbours' },
  { number: 203, title: 'Remove Linked List Elements', relation: 'similar_to', pattern: 'dummy head simplifies edits at the front' },
];

const CODE = `counts = Counter(node.val for node in walk(head))
dummy = tail = ListNode(0)
for node in walk(head):
    if counts[node.val] == 1:
        tail.next = ListNode(node.val)
        tail = tail.next
return dummy.next
`;

export const template = {
  category: 'Linked List',
  pattern: 'Count, then copy the unique nodes',
  templateName: 'count-then-copy-list',
  title: 'Remove Duplicates From an Unsorted Linked List',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Keep rule', text: 'Keep nodes that occur once, or keep the first copy only.' },
    { name: 'Empty list', text: 'Return an empty result without a pass.' },
    { name: 'Repeated values', text: 'Values that appear many times disappear entirely.' },
  ],
  patterns: [
    { name: 'Two passes', text: 'Count first, then rebuild in order.' },
    { name: 'Dummy head', text: 'A placeholder node makes the first insertion uniform.' },
    { name: 'Order kept', text: 'Copying in original order keeps the surviving nodes sorted as given.' },
  ],
};
