// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Split an even total into as many distinct positive even numbers as possible.
import { python } from './algorithm';

const SIMILAR = [
  { number: 279, title: "Perfect Squares", relation: 'similar_to', pattern: "split a total into parts" },
  { number: 343, title: "Integer Break", relation: 'similar_to', pattern: "split to optimise" },
  { number: 322, title: "Coin Change", relation: 'similar_to', pattern: "build a total from parts" },
];

export const template = {
  category: "Greedy",
  pattern: "Smallest distinct parts",
  templateName: "smallest-parts-first",
  title: "Maximum Split of Positive Even Integers",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Odd parts", text: "Start with 1 and step by two." },
    { name: "At most k parts", text: "Stop after k parts." },
  ],
  patterns: [
    { name: "Smallest first", text: "Use the smallest allowed values to get the most parts." },
    { name: "Remainder to last", text: "Fold the remainder into the last part." },
  ],
};
