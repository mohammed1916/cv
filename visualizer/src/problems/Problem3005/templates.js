import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "count values then compare counts" },
    { number: 169, title: "Majority Element", relation: "similar_to", pattern: "find the most frequent value" },
    { number: 347, title: "Top K Frequent Elements", relation: "similar_to", pattern: "frequency table" },
  ],
  code: python,
  commonChanges: [
    { name: "Min frequency", text: "Use the minimum frequency instead." },
    { name: "Return values", text: "Return the distinct values instead of the sum of counts." },
  ],
  patterns: [
    { name: "Count", text: "Use a Counter to tally each value." },
    { name: "Sum the winners", text: "Add the counts of all values that equal the highest count." },
  ],
};
