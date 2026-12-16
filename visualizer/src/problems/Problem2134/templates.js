// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Group all ones into one block of a circular array using the fewest swaps.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1151, title: "Minimum Swaps to Group All 1's Together", relation: 'similar_to', pattern: "fixed window of zeros" },
  { number: 1004, title: "Max Consecutive Ones III", relation: 'similar_to', pattern: "window with a budget" },
  { number: 485, title: "Max Consecutive Ones", relation: 'similar_to', pattern: "runs of ones" },
];

export const template = {
  category: "Sliding window",
  pattern: "Fixed window over a doubled array",
  templateName: "circular-fixed-window",
  title: "Minimum Swaps to Group All 1's Together II",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Non circular", text: "Use the same window without wrapping." },
    { name: "Groups of zeros", text: "Count ones inside the window instead." },
  ],
  patterns: [
    { name: "Fixed width", text: "The width equals the number of ones." },
    { name: "Wrap by doubling", text: "Extend the array or use index modulo n." },
  ],
};
