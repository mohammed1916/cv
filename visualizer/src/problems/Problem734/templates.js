// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pair lookup.
import { python } from './algorithm'

const SIMILAR = [
  { number: 737, title: "Sentence Similarity II", relation: 'similar_to', pattern: "same pair lookup idea" },
  { number: 839, title: "Similar String Groups", relation: 'similar_to', pattern: "same pair lookup idea" },
];

export const template = {
  category: "Hashing",
  pattern: "Pair lookup",
  templateName: "similar-pair-set",
  title: "Sentence Similarity",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Symmetry", text: "Store each pair in both directions." },
    { name: "Transitivity", text: "Chain similarity with union find for the harder version." },
  ],
  patterns: [
    { name: "Set of pairs", text: "A hash set gives constant-time membership." },
    { name: "Length check", text: "Reject sentences with unequal word counts first." },
  ],
};
