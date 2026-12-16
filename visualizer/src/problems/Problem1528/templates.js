// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Permutation placement.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1920, title: "Build Array from Permutation", relation: 'similar_to', pattern: "using a permutation as indices" },
  { number: 41, title: "First Missing Positive", relation: 'similar_to', pattern: "placing values at their own index" },
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "a range of unique indices" },
];

export const template = {
  category: "Array",
  pattern: "Permutation placement",
  templateName: "permutation-placement",
  title: "Shuffle String",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Inverse", text: "Apply the inverse permutation to restore the original." },
    { name: "In place", text: "Cycle through the swaps without extra space." },
  ],
  patterns: [
    { name: "Direct write", text: "The index array says where each letter goes." },
    { name: "Unique target", text: "Each index appears once, so nothing overwrites." },
  ],
};
