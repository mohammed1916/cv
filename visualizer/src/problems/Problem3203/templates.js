// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 543, title: "Diameter of Binary Tree", relation: "similar_to", pattern: "longest path in a tree" },
  { number: 310, title: "Minimum Height Trees", relation: "similar_to", pattern: "centre of a tree shortens the longest path" },
];

export const template = {
  category: 'Tree',
  pattern: 'Combine the two diameters',
  templateName: 'problem3203-main',
  title: 'Find Minimum Diameter After Merging Two Trees',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Diameter by two searches", text: "Find the diameter by a search from any node to the farthest node, then a search from that node." },
    { name: "Edge weights", text: "With weighted edges use a weighted search for the farthest node." },
    { name: "Merge cost", text: "The joined diameter is the largest of the two diameters and the sum of both radii plus the new edge." },
  ],
  patterns: [
    { name: "Radius of each tree", text: "The best attachment points are the two tree centres, giving radius half the diameter, rounded up." },
    { name: "Take the largest", text: "The merged diameter is at least each original diameter." },
  ],
};
