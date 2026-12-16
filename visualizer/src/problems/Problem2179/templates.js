// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count triples of values that appear in the same relative order in both permutations.
import { python } from './algorithm';

const SIMILAR = [
  { number: 315, title: "Count of Smaller Numbers After Self", relation: 'similar_to', pattern: "count smaller on one side" },
  { number: 493, title: "Reverse Pairs", relation: 'similar_to', pattern: "count pairs with an ordering condition" },
  { number: 327, title: "Count of Range Sum", relation: 'similar_to', pattern: "counting with a tree" },
];

export const template = {
  category: "Indexed tree",
  pattern: "Positions in the second order",
  templateName: "position-map-counting",
  title: "Count Good Triplets in an Array",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Longer arrays", text: "Use a Fenwick tree for the left count." },
    { name: "Pairs only", text: "Use only one side count." },
  ],
  patterns: [
    { name: "Remap positions", text: "Replace values by their positions in the second array." },
    { name: "Count left and right", text: "Multiply the two counts." },
  ],
};
