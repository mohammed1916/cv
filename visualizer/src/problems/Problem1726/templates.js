// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Count pair products.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "counting in a map" },
  { number: 454, title: "4Sum II", relation: 'similar_to', pattern: "pair sums counted in a map" },
];

export const template = {
  category: "Hash Table",
  pattern: "Count pair products",
  templateName: 'problem1726-main',
  title: "Tuple with Same Product",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group size", text: "Eight orderings per two pairs." },
    { name: "Operation", text: "Use sums for other tuples." },
  ],
  patterns: [
    { name: "Pair product map", text: "Tally products." },
    { name: "Combinatorics", text: "Pairs of pairs." },
  ],
};
