// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Bitmask DP over killed monsters',
  templateName: 'problem2403-main',
  title: 'Minimum Time to Kill All Monsters',
  similarProblems: [
    { number: 1986, title: "Minimum Number of Work Sessions to Finish the Tasks", relation: "similar_to", pattern: "bitmask DP over finished tasks" },
    { number: 847, title: "Shortest Path Visiting All Nodes", relation: "similar_to", pattern: "state is a visited-set mask" },
    { number: 526, title: "Beautiful Arrangement", relation: "similar_to", pattern: "mask over used items" },
  ],
  code: python,
  commonChanges: [
    { name: "Gain per kill", text: "If kills raise power by a different step, update the growth formula in the ceiling." },
    { name: "Order search", text: "Try each unkilled monster as the next to kill." },
  ],
  patterns: [
    { name: "Mask of kills", text: "The mask says which monsters are dead; popcount gives the growth." },
    { name: "Ceiling days", text: "Days for the next monster are ceil of power over growth." },
  ],
};
