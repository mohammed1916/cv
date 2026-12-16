// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Hashing and heap",
  pattern: "Top five per group",
  templateName: "problem1086-top-five-per-group",
  title: "High five",
  similarProblems: [
    { number: 347, title: "Top K Frequent Elements", relation: 'similar_to', pattern: "top k with a heap" },
    { number: 692, title: "Top K Frequent Words", relation: 'similar_to', pattern: "top k with ordering" },
  ],
  code: python,
  commonChanges: [
    { name: "k", text: "Change five to any k." },
    { name: "Order", text: "Sort students by id for stable output." },
  ],
  patterns: [
    { name: "Group by id", text: "Collect scores per student." },
    { name: "Min-heap of size k", text: "Keep only the k best scores." },
  ],
};
