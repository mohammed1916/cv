// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Bit Manipulation",
  pattern: "Keep a remainder",
  templateName: "problem1018-keep-a-remainder",
  title: "Binary Prefix Divisible By 5",
  similarProblems: [
    { number: 1015, title: "Smallest Integer Divisible by K", relation: 'similar_to', pattern: "track remainders" },
    { number: 523, title: "Continuous Subarray Sum", relation: 'similar_to', pattern: "remainder tracking" },
  ],
  code: python,
  commonChanges: [
    { name: "Divisor", text: "Change 5 to any other divisor." },
    { name: "Update", text: "Double the remainder, add the bit and take the modulus." },
  ],
  patterns: [
    { name: "Shift and add", text: "Each new bit multiplies the number by two and adds the bit." },
    { name: "Mod each step", text: "Keep the remainder small to avoid overflow." },
  ],
};
