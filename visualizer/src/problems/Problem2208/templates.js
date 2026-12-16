// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1962, title: "Remove Stones to Minimize the Total", relation: 'similar_to', pattern: "halve the largest pile each time" },
  { number: 1046, title: "Last Stone Weight", relation: 'similar_to', pattern: "repeatedly take the largest item" },
  { number: 1167, title: "Minimum Cost to Connect Sticks", relation: 'similar_to', pattern: "heap-driven greedy" },
];

export const template = {
  category: "Heap",
  pattern: "Max-heap greedy",
  templateName: "minimum-operations-to-halve-array-sum",
  title: "Minimum Operations to Halve Array Sum",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different reduction", text: "Replace halving with another shrink rule and keep the same heap." },
    { name: "Target sum", text: "Change the stopping threshold to another fraction of the sum." },
  ],
  patterns: [
    { name: "Largest first", text: "Halving the largest value reduces the sum the most." },
    { name: "Floating values", text: "Halved values stay in the heap and can be halved again." },
  ],
};
