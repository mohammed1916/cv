// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template scans left to right and flips a window of k bits as soon as the leftmost zero is found, tracking flips that end.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1004, title: 'Max Consecutive Ones III', relation: 'similar_to', pattern: 'a sliding window over bits that can be changed a fixed number of times' },
  { number: 2104, title: 'Sum of Subarray Ranges', relation: 'similar_to', pattern: 'a running effect that ends after a fixed span, tracked by an array' },
  { number: 1526, title: 'Minimum Number of Increments on Subarrays to Form a Target Array', relation: 'similar_to', pattern: 'a greedy pass that charges an action when a value first appears' },
];

export const template = {
  category: 'Greedy with a window',
  pattern: 'Greedy flip at the leftmost zero',
  templateName: 'greedy-flip-window-leftmost',
  title: 'Minimum number of k consecutive bit flips',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Flip count limit', text: 'Stop as soon as the count of flips passes a limit, returning -1 early.' },
    { name: 'Different window', text: 'Change the width of the flip window while keeping the same running count.' },
    { name: 'Reset flags', text: 'Undo a flip when its window ends by a stored end marker, as the template does.' },
  ],
  patterns: [
    { name: 'Leftmost zero is forced', text: 'The leftmost zero can only be fixed by a flip that starts at it, so the choice is forced.' },
    { name: 'Track flips that end', text: 'A flip stops affecting bits after its window, so the count is reduced at that position.' },
    { name: 'One pass', text: 'Each position is decided once, so the scan is linear.' },
  ],
};
