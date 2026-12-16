// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 961, title: "N-Repeated Element in Size 2N Array", relation: 'similar_to', pattern: "count values with a set or map" },
  { number: 136, title: "Single Number", relation: 'similar_to', pattern: "parity of counts" },
  { number: 217, title: "Contains Duplicate", relation: 'similar_to', pattern: "track seen values" },
];

export const template = {
  category: "Hash table",
  pattern: "Count then check parity",
  templateName: "divide-array-into-equal-pairs",
  title: "Divide Array Into Equal Pairs",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Odd length", text: "An odd-length list can never be paired." },
    { name: "Triples", text: "For groups of three, test count modulo 3 instead." },
  ],
  patterns: [
    { name: "Frequency count", text: "Count each value once." },
    { name: "Parity test", text: "Every count must be even." },
  ],
};
