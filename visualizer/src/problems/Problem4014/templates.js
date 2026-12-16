// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Greedy pairing of largest with largest',
  templateName: 'approach-greedy-pairing-of-largest-with-largest',
  title: 'Minimum Total Price After Applying Discounts',
  similarProblems: [
    { number: 561, title: "Array Partition", relation: "similar_to", pattern: "sort and pair elements by rank" },
    { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "sort both sides and match the biggest with the biggest" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Smallest with smallest", text: "If the goal flips to maximise cost, pair the largest price with the smallest discount." },
    { name: "Unequal lengths", text: "Pair only up to the shorter list; leftover prices stay at full cost." },
    { name: "Percent scaling", text: "The total is kept in hundredths, so divide by 100 only at the end." },
  ],
  patterns: [
    { name: "Sort both descending", text: "Sorting both lists makes the biggest saving land on the biggest price." },
    { name: "Pair by rank", text: "Walk both sorted lists together and subtract the saving of each pair." },
    { name: "No discounts", text: "With an empty discount list, the answer is the plain sum of prices." },
  ],
};
