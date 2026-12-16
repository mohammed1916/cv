// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1692, title: "Count Ways to Distribute Candies", relation: "similar_to", pattern: "distribute items into non-empty groups" },
  { number: 2305, title: "Fair Distribution of Cookies", relation: "similar_to", pattern: "assign items to groups" },
];

export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "find-the-number-of-possible-ways-for-an-event",
  title: "Find the Number of Possible Ways for an Event",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Score choices", text: "Each band gets a score from one to y, which multiplies by y to the power of the band count." },
    { name: "Empty stages", text: "Allow empty stages by summing over the number of stages used." },
    { name: "Modulo", text: "Take every product modulo the stated number." },
  ],
  patterns: [
    { name: "Stage groups", text: "Count ways to put performers on stages with the number of used stages fixed." },
    { name: "Assign stage names", text: "Multiply by the number of ways to pick which stages are used." },
    { name: "Add scores", text: "Multiply by y raised to the power of the number of bands." },
  ],
};
