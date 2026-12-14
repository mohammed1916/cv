// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template finds the middle with two pointers, reverses the second half in place, then compares the halves node by node.
import { python } from './algorithm';

const SIMILAR = [
  { number: 206, title: 'Reverse Linked List', relation: 'similar_to', pattern: 'the in-place reversal used for the second half' },
  { number: 876, title: 'Middle of the Linked List', relation: 'similar_to', pattern: 'the slow and fast pointers that locate the middle' },
  { number: 143, title: 'Reorder List', relation: 'similar_to', pattern: 'finds the middle, reverses the second half, then interleaves the two halves' },
];

export const template = {
  category: 'Linked lists',
  pattern: 'Middle, reverse half, compare',
  templateName: 'middle-reverse-half-compare',
  title: 'Palindrome linked list',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Restore the list', text: 'Reverse the second half back after comparing, if the list must not change.' },
    { name: 'Odd length', text: 'Skip the middle node when the length is odd; the comparison runs over the two halves only.' },
    { name: 'Array copy', text: 'Copy the values into an array and compare with its reverse when extra space is acceptable.' },
  ],
  patterns: [
    { name: 'Fast and slow pointers', text: 'When the fast pointer reaches the end, the slow pointer is at the middle.' },
    { name: 'Reverse in place', text: 'Reversing a segment only changes the next pointers, so no extra list is needed.' },
    { name: 'Compare the halves', text: 'Two halves of equal length are equal exactly when the list reads the same both ways.' },
  ],
};
