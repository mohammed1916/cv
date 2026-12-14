// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template scans windows of adjacent values, shrinking each by the gcd of the window, and keeps the shortest that reaches one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1979, title: 'Find Greatest Common Divisor of Array', relation: 'similar_to', pattern: 'a gcd folded over the values, with the running result carried forward' },
  { number: 2447, title: 'Number of Subarrays With GCD Equal to K', relation: 'similar_to', pattern: 'the gcd of each window ending at a position, updated as the window grows' },
  { number: 1998, title: 'GCD Sort of an Array', relation: 'variation_of', pattern: 'gcd relations between neighbouring values decide what is reachable' },
];

export const template = {
  category: 'GCD and Windows',
  pattern: 'Shortest window whose gcd is one',
  templateName: 'shortest-gcd-window',
  title: 'Operations to reach one with gcd',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different target value', text: 'Look for a window whose gcd is a different value; the window scan is unchanged.' },
    { name: 'Count windows', text: 'Count the windows with gcd equal to the target instead of finding the shortest.' },
    { name: 'Return value', text: 'Return the window itself, by recording its start and end.' },
  ],
  patterns: [
    { name: 'Gcd only shrinks', text: 'The gcd of a window cannot grow when elements are added, so a window once at one stays at one as it grows.' },
    { name: 'Existing one is a shortcut', text: 'If a one already exists, the answer is simply the number of other elements.' },
    { name: 'Shortest is the best start', text: 'A shorter window that reaches one gives a smaller total, so the scan keeps the minimum length.' },
  ],
};
