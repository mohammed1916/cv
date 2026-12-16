// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Value counts",
  templateName: "problem923-value-counts",
  title: "3Sum With Multiplicity",
  similarProblems: [
    { number: 15, title: "3Sum", relation: 'similar_to', pattern: "sorted array with two pointers" },
    { number: 16, title: "3Sum Closest", relation: 'similar_to', pattern: "track the best total while moving pointers" },
    { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "two pointers on sorted values" },
  ],
  code: python,
  commonChanges: [
    { name: "Counting rule", text: "Distinct values multiply counts, two equal values use a pair count, three equal values use a triple count." },
    { name: "Target change", text: "Only the needed third value changes; the counting rules stay." },
  ],
  patterns: [
    { name: "Count each value", text: "A small value range allows counting instead of tracking positions." },
    { name: "Case split by equality", text: "Handle all-distinct, one pair and all-equal cases separately." },
  ],
};
