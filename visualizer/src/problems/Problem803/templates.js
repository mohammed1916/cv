// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: reverse the hits.
import { python } from './algorithm'

const SIMILAR = [
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "same reverse the hits idea" },
  { number: 721, title: "Accounts Merge", relation: 'similar_to', pattern: "same reverse the hits idea" },
];

export const template = {
  category: "Union find",
  pattern: "Reverse the hits",
  templateName: "reverse-union-find",
  title: "Bricks Falling When Hit",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Ceiling node", text: "Link top row bricks to a virtual roof." },
    { name: "Size count", text: "Compare the roof component size before and after." },
  ],
  patterns: [
    { name: "Reverse order", text: "Adding is easier than removing for union find." },
    { name: "Subtract the added brick", text: "The restored brick does not count as fallen." },
  ],
};
