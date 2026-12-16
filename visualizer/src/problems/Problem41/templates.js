// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Cyclic placement",
  templateName: "place-values-at-index",
  title: "First Missing Positive",
  similarProblems: [
    { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "cyclic placement" },
    { number: 287, title: "Find the Duplicate Number", relation: 'similar_to', pattern: "cyclic placement" },
    { number: 442, title: "Find All Duplicates in an Array", relation: 'similar_to', pattern: "cyclic placement" },
  ],
  code: python,
  commonChanges: [
    { name: "Missing number", text: "With values from zero to n the same swapping finds the missing value." },
    { name: "Duplicates", text: "A value already in its place reveals a duplicate." },
  ],
  patterns: [
    { name: "Index as table", text: "The array itself acts as a hash table so no extra space is needed." },
    { name: "Range filter", text: "Only values from one to the length can be answers." },
  ],
};
