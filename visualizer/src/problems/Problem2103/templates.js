// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the rods that hold a ring of every colour.
import { python } from './algorithm';

const SIMILAR = [
  { number: 771, title: "Jewels and Stones", relation: 'similar_to', pattern: "membership counting" },
  { number: 1832, title: "Check if the Sentence Is Pangram", relation: 'similar_to', pattern: "all required symbols present" },
  { number: 387, title: "First Unique Character in a String", relation: 'similar_to', pattern: "tally characters then check" },
];

export const template = {
  category: "Hash set",
  pattern: "Colour mask per rod",
  templateName: "colour-mask",
  title: "Rings and Rods",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "More colours", text: "Use more bits in the mask." },
    { name: "Need counts", text: "Replace the mask with a counter per colour." },
  ],
  patterns: [
    { name: "Bitmask per key", text: "One bit per colour makes completeness a single comparison." },
    { name: "Single pass", text: "Read the input once and update the rod as you go." },
  ],
};
