// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1109, title: "Corporate Flight Bookings", relation: 'similar_to', pattern: "accumulate effects over ranges" },
  { number: 1094, title: "Car Pooling", relation: 'similar_to', pattern: "running totals over positions" },
  { number: 2381, title: "Shifting Letters II", relation: 'similar_to', pattern: "shifts over ranges" },
];

export const template = {
  category: "Prefix sum",
  pattern: "Suffix sums of shifts",
  templateName: "shifting-letters",
  title: "Shifting Letters",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Direction", text: "Sum from the right so each letter gets all shifts at and after it." },
    { name: "Modulus", text: "Reduce by 26 to avoid overflow." },
  ],
  patterns: [
    { name: "Running total", text: "Keep one total that grows as you walk left." },
    { name: "Rotate letters", text: "Convert to 0 to 25, add the total, wrap, convert back." },
  ],
};
