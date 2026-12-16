// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Count then compare',
  templateName: 'problem2283-main',
  title: 'Check if Number Has Equal Digit Count and Digit Value',
  similarProblems: [
    { number: 1207, title: "Unique Number of Occurrences", relation: "similar_to", pattern: "count then compare counts" },
    { number: 383, title: "Ransom Note", relation: "similar_to", pattern: "letter counts compared against a requirement" },
  ],
  code: python,
  commonChanges: [
    { name: "Wrong base", text: "If the number uses a different base, convert each digit with the same counting loop." },
    { name: "Self describing", text: "To search for such numbers, test the count rule at every position of a candidate." },
  ],
  patterns: [
    { name: "Count array", text: "A ten-slot array holds how often each digit appears." },
    { name: "Compare by index", text: "At position i the digit written must equal the count of i, so check all positions." },
  ],
};
