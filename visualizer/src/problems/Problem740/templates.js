// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: take or skip by value.
import { python } from './algorithm'

const SIMILAR = [
  { number: 198, title: "House Robber", relation: 'similar_to', pattern: "same take or skip by value idea" },
  { number: 213, title: "House Robber II", relation: 'similar_to', pattern: "same take or skip by value idea" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Take or skip by value",
  templateName: "house-robber-by-value",
  title: "Delete and Earn",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Neighbour rule", text: "Change the forbidden distance from one to another gap." },
    { name: "Bucket sums", text: "Sum points per value first." },
  ],
  patterns: [
    { name: "Rolling pair", text: "Only the last two states matter." },
    { name: "Take or skip", text: "Compare taking against skipping." },
  ],
};
