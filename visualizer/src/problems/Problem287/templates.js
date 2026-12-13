// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is cycle detection with two pointers: a slow pointer moves one step and a fast pointer moves two steps.
// Here the "list" is the array itself, where index i points to nums[i].

const SIMILAR = [
  { number: 142, title: 'Linked List Cycle II', relation: 'variation_of', pattern: 'the same two-pointer meeting, followed by a second walk from the start to find the cycle entrance' },
  { number: 141, title: 'Linked List Cycle', relation: 'similar_to', pattern: 'fast and slow pointers either meet (cycle) or the fast pointer reaches the end (no cycle)' },
  { number: 202, title: 'Happy Number', relation: 'similar_to', pattern: 'a sequence defined by repeated transformation is a hidden cycle, found with fast and slow pointers' },
];

const CODE = `def find_duplicate(nums):
    slow = nums[0]
    fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break
    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Fast and slow pointers on an implicit cycle',
  templateName: 'floyd-cycle-entrance',
  title: 'Find the duplicate number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Input as a sequence', text: 'When the values define a next-step function, keep the same two pointers and change only the step rule that produces the next index.' },
    { name: 'Return the entrance or the meeting point', text: 'Stop after the first meeting to detect a cycle; continue with a second walk from the start to return the entrance, which is the repeated value here.' },
    { name: 'Constant extra memory', text: 'Keep only the two pointers rather than a set of visited values, so the extra space stays constant even when the input is large.' },
  ],
  patterns: [
    { name: 'Two speeds', text: 'The fast pointer gains one step per turn on the slow pointer, so inside a cycle the two must meet.' },
    { name: 'Meet, then restart', text: 'After the meeting, moving one pointer back to the start and advancing both at equal speed makes them meet again exactly at the cycle entrance.' },
    { name: 'Index as a pointer', text: 'Reading nums[i] as the next node turns a plain array into an implicit linked list, so list techniques apply without extra storage.' },
  ],
};
