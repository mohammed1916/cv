// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count the ways to place dividers so every section holds exactly two seats.
import { python } from './algorithm';

const SIMILAR = [
  { number: 91, title: "Decode Ways", relation: 'similar_to', pattern: "count ways with local choices" },
  { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "count arrangements" },
  { number: 70, title: "Climbing Stairs", relation: 'similar_to', pattern: "count of ways by position" },
];

export const template = {
  category: "Counting",
  pattern: "Multiply the choices",
  templateName: "product-of-gaps",
  title: "Number of Ways to Divide a Long Corridor",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different seats per section", text: "Group by that many seats." },
    { name: "Return the layouts", text: "Enumerate instead of counting." },
  ],
  patterns: [
    { name: "Pair the seats", text: "Track which seat number you are on." },
    { name: "Multiply gaps", text: "Multiply by the gap size between pairs." },
  ],
};
