// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hash map",
  pattern: "Frequency map and complement",
  templateName: "frequency-map-and-complement",
  title: "K-diff Pairs in an Array",
  similarProblems: [
    { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "frequency map and complement" },
    { number: 167, title: "Two Sum II - Input Array Is Sorted", relation: 'similar_to', pattern: "frequency map and complement" },
    { number: 2006, title: "Count Number of Pairs With Absolute Difference K", relation: 'similar_to', pattern: "frequency map and complement" },
  ],
  code: python,
  commonChanges: [
    { name: "Difference", text: "Change k and the complement shifts." },
    { name: "Zero case", text: "Handle k equal to zero separately." },
  ],
  patterns: [
    { name: "Complement lookup", text: "For each value look up value plus k." },
    { name: "Distinct pairs", text: "Loop over distinct values so each pair is counted once." },
  ],
};
