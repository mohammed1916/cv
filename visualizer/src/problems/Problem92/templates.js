// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is in-place splicing: stop before the window, then lift each node after curr to the front of the window.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: 'Reverse Linked List', relation: 'variation_of', pattern: 'the same rewiring, applied to the whole list instead of a window' },
  { number: 25, title: 'Reverse Nodes in k-Group', relation: 'similar_to', pattern: 'reverse fixed-size groups and reconnect each group to the next' },
  { number: 24, title: 'Swap Nodes in Pairs', relation: 'similar_to', pattern: 'a dummy head and a short splice that repeats along the list' },
];

export const template = {
  category: 'Linked List',
  pattern: 'Dummy head and in-place splice',
  templateName: 'window-splice-reverse',
  title: 'Reverse a window of a linked list',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Window by value', text: 'Find the window boundaries by comparing values instead of positions.' },
    { name: 'Repeat per group', text: 'Run the same window reversal on each k-group and reconnect the groups.' },
    { name: 'Return the list', text: 'Return the dummy head next field rather than the window, so the new head is handled without a special case.' },
  ],
  patterns: [
    { name: 'Dummy head', text: 'A node before the list lets the first window node be changed with the same code as the others.' },
    { name: 'Lift, do not copy', text: 'Each step moves one node to the front of the window by changing pointers only.' },
    { name: 'Stop at the window end', text: 'Only right minus left lifts are needed, so the loop never touches nodes after the window.' },
  ],
};
