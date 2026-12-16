// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sum of distances to the mean.
import { python } from './algorithm';

const SIMILAR = [
  { number: 462, title: "Minimum Moves to Equal Array Elements II", relation: 'similar_to', pattern: "moving values to a common target" },
  { number: 453, title: "Minimum Moves to Equal Array Elements", relation: 'similar_to', pattern: "moves needed to equalise" },
];

export const template = {
  category: "Math",
  pattern: "Sum of distances to the mean",
  templateName: "distance-to-mean",
  title: "Minimum Operations to Make Array Equal",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Closed form", text: "Use the formula for the sum of the first half of values." },
    { name: "Other sequence", text: "Use another arithmetic sequence for the array." },
  ],
  patterns: [
    { name: "Pair mirrors", text: "A low value gives to its mirror high value." },
    { name: "Sum the gaps", text: "Add each lower value distance to the target." },
  ],
};
