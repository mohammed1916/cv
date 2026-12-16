// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Heap and sliding window",
  pattern: "Two heaps with lazy removal",
  templateName: "two-heaps-with-lazy-removal",
  title: "Sliding Window Median",
  similarProblems: [
    { number: 295, title: "Find Median from Data Stream", relation: 'similar_to', pattern: "two heaps with lazy removal" },
    { number: 239, title: "Sliding Window Maximum", relation: 'similar_to', pattern: "two heaps with lazy removal" },
  ],
  code: python,
  commonChanges: [
    { name: "Statistic", text: "Change the heap sizes to read a different rank than the median." },
    { name: "Removal method", text: "Use lazy deletion or a sorted structure to drop the leaving value." },
  ],
  patterns: [
    { name: "Balanced halves", text: "A max-heap of the lower half and min-heap of the upper half keep the median at the tops." },
    { name: "Lazy removal", text: "Mark outgoing values and discard them only when they reach a heap top." },
  ],
};
