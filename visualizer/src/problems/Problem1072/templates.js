// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hashing",
  pattern: "Normalize rows",
  templateName: "problem1072-normalize-rows",
  title: "Flip columns for maximum equal rows",
  similarProblems: [
    { number: 1074, title: "Number of Submatrices That Sum to Target", relation: 'similar_to', pattern: "count matrices by key" },
    { number: 560, title: "Subarray Sum Equals K", relation: 'similar_to', pattern: "count with a hash map" },
  ],
  code: python,
  commonChanges: [
    { name: "Normalize", text: "XOR each row with its first value so equivalent rows match." },
    { name: "Count", text: "The answer is the largest count of identical normalized rows." },
  ],
  patterns: [
    { name: "Row as key", text: "Turn a normalized row into a hashable key." },
    { name: "Complement", text: "A row and its complement flip to the same pattern." },
  ],
};
