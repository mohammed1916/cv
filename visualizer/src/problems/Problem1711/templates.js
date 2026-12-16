// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Complement lookup.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "complement in a map" },
  { number: 1814, title: "Count Nice Pairs in an Array", relation: 'similar_to', pattern: "count pairs by key in a map" },
];

export const template = {
  category: "Hash Table",
  pattern: "Complement lookup",
  templateName: 'problem1711-main',
  title: "Count Good Meals",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Target set", text: "Use another target set such as multiples of k." },
    { name: "Order", text: "Count pairs when seen earlier." },
  ],
  patterns: [
    { name: "Counter map", text: "Increment after the lookups." },
    { name: "Powers list", text: "Try each power of two up to double the max." },
  ],
};
