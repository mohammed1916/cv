// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1000, title: "Minimum Cost to Merge Stones", relation: 'similar_to', pattern: "dp over positions and a count" },
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "dp over positions and a count of pieces" },
  { number: 1235, title: "Maximum Profit in Job Scheduling", relation: 'similar_to', pattern: "skip or take a block ahead" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Table over position and carpets left",
  templateName: "minimum-white-tiles-after-covering-with-carpets",
  title: "Minimum White Tiles After Covering With Carpets",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Carpet length", text: "The jump after covering changes with the carpet length." },
    { name: "Cost version", text: "Replace tile counts with weights to minimise a weighted total." },
  ],
  patterns: [
    { name: "Skip or cover", text: "At each position, skip the tile or cover a block." },
    { name: "Early exit", text: "If enough carpets cover the floor, the answer is zero." },
  ],
};
