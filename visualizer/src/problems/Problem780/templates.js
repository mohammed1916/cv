// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: euclid in reverse.
import { python } from './algorithm'

const SIMILAR = [
  { number: 365, title: "Water and Jug Problem", relation: 'similar_to', pattern: "same euclid in reverse idea" },
  { number: 1071, title: "Greatest Common Divisor of Strings", relation: 'similar_to', pattern: "same euclid in reverse idea" },
];

export const template = {
  category: "Math",
  pattern: "Euclid in reverse",
  templateName: "reverse-euclid",
  title: "Reaching Points",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reverse moves", text: "Only the larger value could have been added." },
    { name: "Modulo speed", text: "Subtract many times at once with remainder." },
  ],
  patterns: [
    { name: "Remainder step", text: "Replace larger by larger mod smaller." },
    { name: "End test", text: "Check the start lies on the final line." },
  ],
};
