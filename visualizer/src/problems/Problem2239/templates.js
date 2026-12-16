// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1827, title: "Minimum Operations to Make the Array Increasing", relation: 'similar_to', pattern: "one scan with a comparison" },
  { number: 1464, title: "Maximum Product of Two Elements in an Array", relation: 'similar_to', pattern: "scan for the best values" },
  { number: 1385, title: "Find the Distance Value Between Two Arrays", relation: 'similar_to', pattern: "compare distances" },
];

export const template = {
  category: "Array",
  pattern: "Linear scan with a tie rule",
  templateName: "find-closest-number-to-zero",
  title: "Find Closest Number to Zero",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Other target", text: "Compare to a target value instead of zero." },
    { name: "Tie rule", text: "Swap which side wins a tie." },
  ],
  patterns: [
    { name: "Distance first", text: "Compare absolute values." },
    { name: "Tie to positive", text: "On equal distance, keep the larger value." },
  ],
};
