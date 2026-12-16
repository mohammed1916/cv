// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Compare the two sets of ids and keep the ones in just one.
import { python } from './algorithm';

const SIMILAR = [
  { number: 175, title: "Combine Two Tables", relation: 'similar_to', pattern: "joins two tables" },
  { number: 183, title: "Customers Who Never Order", relation: 'similar_to', pattern: "rows without a match in the other table" },
];

export const template = {
  category: "Set difference",
  pattern: "Symmetric difference of ids",
  templateName: "symmetric-difference-ids",
  title: "Ids in only one table",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "One side only", text: "Keep only the ids missing from a single table." },
    { name: "Sort", text: "Order the result by id." },
  ],
  patterns: [
    { name: "Set per table", text: "Each table gives a set of ids." },
    { name: "Union minus both", text: "Take the union and remove ids in both." },
  ],
};
