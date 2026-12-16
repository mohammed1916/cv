// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 365, title: "Water and Jug Problem", relation: 'similar_to', pattern: "gcd decides what is reachable" },
  { number: 1071, title: "Greatest Common Divisor of Strings", relation: 'similar_to', pattern: "reduce by a gcd" },
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "compute a gcd" },
];

export const template = {
  category: "Math",
  pattern: "Unfold the mirrors",
  templateName: "mirror-reflection",
  title: "Mirror Reflection",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Reduce", text: "Divide p and q by their gcd before testing parity." },
    { name: "Receptor map", text: "Map the parity pairs to the three receptors." },
  ],
  patterns: [
    { name: "Unfold", text: "Mirror the room instead of bouncing the ray." },
    { name: "Parity", text: "The ray ends where the unfolded line first hits a corner." },
  ],
};
