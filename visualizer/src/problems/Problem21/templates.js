// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the dummy-head splice method: keep a placeholder node in front of the result,
// repeatedly attach the smaller front node to the tail, then attach whatever list remains.

const SIMILAR = [
  { number: 88, title: 'Merge Sorted Array', relation: 'variation_of', pattern: 'the same merge rule, but the output fills an array from the back instead of linking nodes' },
  { number: 23, title: 'Merge k Sorted Lists', relation: 'variation_of', pattern: 'two-list merging is repeated, or the heads are kept in a heap when there are many lists' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'walk two linked lists together with a dummy head and a tail that grows the answer' },
];

const CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def merge_two_lists(list1, list2):
    dummy = ListNode()
    tail = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 if list1 else list2
    return dummy.next
`;

export const template = {
  category: 'Linked List',
  pattern: 'Splice the smaller head onto a dummy-headed result',
  templateName: 'dummy-head-merge',
  title: 'Merge two sorted lists',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison rule', text: 'Change the comparison (ties to either side, descending order, or a key function) and the splice step stays the same.' },
    { name: 'Output container', text: 'Build an array, a count, or a new node chain instead of relinking; the same two heads are still walked in order.' },
    { name: 'More inputs', text: 'With many sorted sources, keep one head per source in a heap and pop the smallest, rather than comparing two heads directly.' },
  ],
  patterns: [
    { name: 'Dummy head', text: 'A placeholder node in front of the result removes the special case for an empty output and gives every attach the same shape.' },
    { name: 'Attach the rest in one step', text: 'Once one list is empty, the other is already sorted, so its remainder is linked in one assignment with no further comparisons.' },
    { name: 'Advance the list you took from', text: 'Only the head that was attached moves forward, so each node is visited once and the total work is linear in both lengths.' },
  ],
};
