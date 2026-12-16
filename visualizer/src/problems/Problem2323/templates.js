// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Pair sorted jobs with sorted workers',
  templateName: 'problem2323-main',
  title: 'Find Minimum Time to Finish All Jobs II',
  similarProblems: [
    { number: 1877, title: "Minimize Maximum Pair Sum in Array", relation: "similar_to", pattern: "sort and pair extremes to balance" },
    { number: 455, title: "Assign Cookies", relation: "similar_to", pattern: "sort both lists and match in order" },
  ],
  code: python,
  commonChanges: [
    { name: "Ceiling division", text: "Each time is the ceiling of job over speed, so use integer arithmetic." },
    { name: "Opposite order", text: "If the best match pairs big with small, sort one list in the other direction." },
  ],
  patterns: [
    { name: "Sort both", text: "Sort jobs and worker speeds in the same order and pair by position." },
    { name: "Max of ceilings", text: "The overall time is the slowest pair." },
  ],
};
