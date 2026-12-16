// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sum minus extremes.
import { python } from './algorithm';

const SIMILAR = [
  { number: 414, title: "Third Maximum Number", relation: 'similar_to', pattern: "tracking maximum and minimum" },
  { number: 1913, title: "Maximum Product Difference Between Two Pairs", relation: 'similar_to', pattern: "using the extremes of an array" },
];

export const template = {
  category: "Array",
  pattern: "Sum minus extremes",
  templateName: "sum-minus-extremes",
  title: "Average Salary Excluding the Minimum and Maximum Salary",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Trim more", text: "Remove more values from each end after sorting." },
    { name: "Median", text: "Use the middle value in place of the mean." },
  ],
  patterns: [
    { name: "One scan", text: "Track the sum, minimum and maximum together." },
    { name: "Subtract both", text: "Take out the two extremes before dividing." },
  ],
};
