import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Hash Table",
  pattern: "Frequency table then smallest pair",
  templateName: "frequency-pair-search",
  title: "Smallest pair with different frequencies",
  similarProblems: [
    { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "count each value and compare frequencies" },
    { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "frequency table drives the choice" },
    { number: 2190, title: "Most Frequent Number Following Key In an Array", relation: "similar_to", pattern: "count values and pick by frequency" },
  ],
  code: python,
  commonChanges: [
    { name: "Same frequency", text: "Require equal frequency by changing the != test to ==." },
    { name: "Largest pair", text: "Scan values from the largest side to find the largest valid pair." },
    { name: "Faster search", text: "Group values by frequency; the answer is among the two smallest values of the first two distinct groups." },
  ],
  patterns: [
    { name: "Count once", text: "A frequency dictionary replaces repeated counting." },
    { name: "Sorted distinct values", text: "Scan sorted distinct values so the first pair found is the smallest." },
  ],
};
