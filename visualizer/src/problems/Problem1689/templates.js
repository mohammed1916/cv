// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Max digit argument.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1558, title: "Minimum Numbers of Function Calls to Make Target Array", relation: 'similar_to', pattern: "bit based counting" },
  { number: 1432, title: "Max Difference You Can Get From Changing an Integer", relation: 'similar_to', pattern: "digit level reasoning" },
];

export const template = {
  category: "Math",
  pattern: "Max digit argument",
  templateName: 'problem1689-main',
  title: "Partitioning Into Minimum Number Of Deci-Binary Numbers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Base", text: "Use another base for a general version." },
    { name: "Output", text: "Return the numbers themselves." },
  ],
  patterns: [
    { name: "Digit bound", text: "Largest digit lower bounds the count." },
    { name: "Construct", text: "Row r puts one in digits of at least r." },
  ],
};
