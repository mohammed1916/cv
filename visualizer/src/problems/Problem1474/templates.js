// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template walks a linked list once, keeping a block of nodes and then unlinking the next block by rewiring one pointer.
import { python } from './algorithm';

const SIMILAR = [
  { number: 19, title: 'Remove Nth Node From End of List', relation: 'similar_to', pattern: 'a walk with a pointer that is moved ahead, then both pointers move together to unlink one node' },
  { number: 83, title: 'Remove Duplicates from Sorted List', relation: 'similar_to', pattern: 'a single pass that rewires next to skip nodes that do not belong' },
  { number: 2095, title: 'Delete the Middle Node of a Linked List', relation: 'variation_of', pattern: 'one pointer rewired past a chosen node, with the walk counting positions' },
];

export const template = {
  category: 'Linked List',
  pattern: 'Keep a block, unlink the next block',
  templateName: 'keep-m-delete-n',
  title: 'Delete blocks from a linked list',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different block sizes', text: 'Change the keep and delete counts; the walk stays a single pass.' },
    { name: 'Delete by value', text: 'Unlink nodes that match a value instead of counting positions.' },
    { name: 'Return value', text: 'Return the new head, or the values left, after the rewiring.' },
  ],
  patterns: [
    { name: 'Walk, count, rewire', text: 'The walk counts kept nodes, and at the boundary the next pointer skips the deleted block in one step.' },
    { name: 'Stop at the end', text: 'When the list ends inside a block, the rewiring simply stops, so no node is read past the tail.' },
    { name: 'Constant extra space', text: 'Only a pointer and two counters are used, because nodes are relinked rather than copied.' },
  ],
};
