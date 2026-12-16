// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Dynamic programming over factories',
  templateName: 'problem2463-main',
  title: 'Minimum Total Distance Traveled',
  similarProblems: [
    { number: 1478, title: "Allocate Mailboxes", relation: "similar_to", pattern: "DP over blocks of neighbours" },
    { number: 475, title: "Heaters", relation: "similar_to", pattern: "match sorted points to sorted servers" },
  ],
  code: python,
  commonChanges: [
    { name: "Limit", text: "Each factory has a limit on robots." },
    { name: "Prefix sums", text: "Prefix sums speed up block cost." },
  ],
  patterns: [
    { name: "Sort both", text: "Sort robots and factories by position." },
    { name: "DP states", text: "State is factory index and robots assigned." },
  ],
};
