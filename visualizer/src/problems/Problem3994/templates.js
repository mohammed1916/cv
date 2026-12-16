// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Count band crossings',
  templateName: 'approach-count-band-crossings',
  title: 'Minimum Adjacent Swaps to Partition Array',
  similarProblems: [
    { number: 75, title: "Sort Colors", relation: "similar_to", pattern: "three value bands ordered left to right" },
    { number: 2340, title: "Minimum Adjacent Swaps to Make a Valid Array", relation: "similar_to", pattern: "adjacent swaps counted by distance to travel" },
    { number: 1536, title: "Minimum Swaps to Arrange a Binary Grid", relation: "similar_to", pattern: "minimum adjacent swaps to reach an ordering" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Two bands", text: "With only two bands, count each element of the later band that sits before an earlier-band element." },
    { name: "More bands", text: "Use a counter per band and add the counts of all later bands as each element is read." },
    { name: "Modulus", text: "Take the result modulo the prime at the end, or after each addition if sums could overflow." },
  ],
  patterns: [
    { name: "Count band crossings", text: "For each element, count how many already-seen elements belong to a later band; each is one swap needed." },
    { name: "Three-slot counter", text: "Keep a count for each of the three bands and update it once per element." },
    { name: "Already sorted", text: "If bands are already in order, every sum is zero and the answer is 0." },
  ],
};
