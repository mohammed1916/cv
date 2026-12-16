// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Extremes after a sort.
import { python } from './algorithm';

const SIMILAR = [
  { number: 628, title: "Maximum Product of Three Numbers", relation: 'similar_to', pattern: "extremes after a sort" },
  { number: 1464, title: "Maximum Product of Two Elements in an Array", relation: 'similar_to', pattern: "top two" },
];

export const template = {
  category: "Sorting",
  pattern: "Extremes after a sort",
  templateName: 'problem1913-main',
  title: "Maximum Product Difference Between Two Pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count", text: "Number of values used." },
    { name: "One pass", text: "Track extremes without sorting." },
  ],
  patterns: [
    { name: "Largest pair", text: "Top two." },
    { name: "Smallest pair", text: "Bottom two." },
  ],
};
