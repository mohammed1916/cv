// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sum and parity.
import { python } from './algorithm'

const SIMILAR = [
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "same sum and parity idea" },
  { number: 279, title: "Perfect Squares", relation: 'similar_to', pattern: "same sum and parity idea" },
];

export const template = {
  category: "Math",
  pattern: "Sum and parity",
  templateName: "triangular-sum-parity",
  title: "Reach a Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Symmetry", text: "Use the absolute value of the target." },
    { name: "Parity", text: "Flipping a move changes the sum by an even amount." },
  ],
  patterns: [
    { name: "Triangular sums", text: "Grow the sum until it reaches the target." },
    { name: "Surplus parity", text: "Extra moves are needed until the excess is even." },
  ],
};
