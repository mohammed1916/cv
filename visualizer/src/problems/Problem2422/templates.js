// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Two pointers',
  templateName: 'approach-two-pointers',
  title: 'Merge Operations to Turn Array Into a Palindrome',
  similarProblems: [
    { number: 125, title: "Valid Palindrome", relation: "similar_to", pattern: "two pointers from both ends" },
    { number: 1312, title: "Minimum Insertion Steps to Make a String Palindrome", relation: "similar_to", pattern: "compare mirrored positions" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Equal case", text: "When the two end values match, move both pointers." },
    { name: "Count merges", text: "Each time the smaller end absorbs its neighbour, add one to the count." },
  ],
  patterns: [
    { name: "Two pointers", text: "Compare the left and right group sums." },
    { name: "Merge the smaller", text: "The smaller side merges inward until the sums match." },
  ],
};
