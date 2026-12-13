// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the three-pass interleaving method: weave each copy next to its original,
// set random pointers through the originals, then split the woven list apart.

const SIMILAR = [
  { number: 133, title: 'Clone Graph', relation: 'variation_of', pattern: 'copy a linked structure node by node, following pointers to nodes that already have a copy' },
  { number: 1490, title: 'Clone N-ary Tree', relation: 'similar_to', pattern: 'deep copy a structure whose nodes point to other nodes, creating each copy once' },
  { number: 430, title: 'Flatten a Multilevel Doubly Linked List', relation: 'similar_to', pattern: 'rewire extra pointers on linked nodes in place, then restore a clean list' },
];

const CODE = `class Node:
    def __init__(self, x, next=None, random=None):
        self.val = x
        self.next = next
        self.random = random

def copy_random_list(head):
    if not head:
        return None
    curr = head
    while curr:
        copy = Node(curr.val)
        copy.next = curr.next
        curr.next = copy
        curr = copy.next
    curr = head
    while curr:
        if curr.random:
            curr.next.random = curr.random.next
        curr = curr.next.next
    curr = head
    copy_head = head.next
    while curr:
        copy = curr.next
        curr.next = copy.next
        if copy.next:
            copy.next = copy.next.next
        curr = curr.next
    return copy_head
`;

export const template = {
  category: 'Linked List',
  pattern: 'Interleave copies to place random pointers',
  templateName: 'interleave-copy-pointers',
  title: 'Copy list with random pointer',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Extra pointer', text: 'With another pointer on each node, the same weave places it: copy the target of the original pointer onto the copy in the middle pass.' },
    { name: 'No extra space', text: 'Dropping the hash map keeps the copy in constant extra space, since each copy is reachable from its original as the neighbour.' },
    { name: 'Restore the input', text: 'Splitting the woven list in the last pass returns the original links, so the input is left unchanged after copying.' },
  ],
  patterns: [
    { name: 'Weave, then split', text: 'Each copy sits right after its original, so the copy of any node is always one step away and no lookup table is needed.' },
    { name: 'Copy the neighbour', text: 'The random target of a copy is the node after the original random target, which is the copy of that target.' },
    { name: 'Three separate passes', text: 'Weaving, setting random pointers and splitting each finish before the next begins, so no pointer is read while it is half-updated.' },
  ],
};
