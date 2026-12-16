// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 852, title: "Peak Index in a Mountain Array", relation: "similar_to", pattern: "one peak, same climb" },
  { number: 1095, title: "Find in Mountain Array", relation: "similar_to", pattern: "search a mountain shaped array" },
  { number: 153, title: "Find Minimum in Rotated Sorted Array", relation: "similar_to", pattern: "binary search without a target" },
];

export const template = {
  category: "Binary search",
  pattern: "Climb toward the larger side",
  templateName: "peak-binary-search",
  title: "Find Peak Element",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Which peak", text: "Any peak is accepted, so you can choose the climbing side freely." },
    { name: "Plateaus", text: "If neighbours may be equal, the climb rule no longer guarantees a peak." },
  ],
  patterns: [
    { name: "Slope test", text: "If the right neighbour is larger, a peak lies to the right." },
    { name: "Shrink to one", text: "The range keeps a peak until one index remains." },
  ],
};
