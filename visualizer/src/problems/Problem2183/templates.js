// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count pairs of positions whose values multiply to something divisible by k.
import { python } from './algorithm';

const SIMILAR = [
  { number: 974, title: "Subarray Sums Divisible by K", relation: 'similar_to', pattern: "divisibility by k" },
  { number: 1, title: "Two Sum", relation: 'similar_to', pattern: "pair counting with a map" },
  { number: 1979, title: "Find Greatest Common Divisor of Array", relation: 'similar_to', pattern: "greatest common divisor" },
];

export const template = {
  category: "Math",
  pattern: "Group by gcd",
  templateName: "gcd-groups",
  title: "Count Array Pairs Divisible by K",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Sum not product", text: "Group by remainder instead." },
    { name: "Count triples", text: "Match three groups." },
  ],
  patterns: [
    { name: "Compress to gcd", text: "Replace each value by its gcd with k." },
    { name: "Match groups", text: "Compare each pair of gcd values." },
  ],
};
