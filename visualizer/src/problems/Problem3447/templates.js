// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Group scan",
  templateName: "assign-elements-to-groups-with-constraints",
  title: "Assign Elements to Groups with Constraints",
  similarProblems: [
    { number: 204, title: 'Count Primes', relation: 'similar_to', pattern: 'sieve over multiples' },
    { number: 1627, title: 'Graph Connectivity With Threshold', relation: 'similar_to', pattern: 'walk multiples of a number' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest index', text: 'To pick the largest index instead of the smallest, keep the last index when recording values.' },
    { name: 'Prime limit', text: 'Only primes need to be sieved if the question is about prime divisors.' },
    { name: 'Duplicate values', text: 'Keep the first index of each value so duplicates do not override it.' },
  ],
  patterns: [
    { name: "Group scan", text: "Scan the groups and elements, checking divisibility with the group sizes." },
  ],
};
