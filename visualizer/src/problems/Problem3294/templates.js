// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a linked list walk: follow the next pointers from the head and copy each value into an array.

export const template = {
  category: 'Linked List',
  pattern: 'Walk nodes into an array',
  templateName: 'linked-list-to-array',
  title: 'Convert doubly linked list to array II',
  similarProblems: [
    { number: 206, title: 'Reverse Linked List', relation: 'similar_to', pattern: 'walk the next pointers one node at a time' },
    { number: 2095, title: 'Delete the Middle Node of a Linked List', relation: 'similar_to', pattern: 'find a node by walking the list' },
  ],
  code: `def list_to_array(head):
    out = []
    node = head
    # a doubly linked list keeps prev and next; walking next visits each node once
    while node is not None:
        out.append(node.val)
        node = node.next
    return out
`,
  commonChanges: [
    { name: 'Start point', text: 'Start from a given node instead of the head when the question asks for a part.' },
  ],
  patterns: [
    { name: 'Single walk', text: 'One pass over the pointers collects every value in order.' },
  ],
};
