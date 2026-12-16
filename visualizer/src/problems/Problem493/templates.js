// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Merge sort and counting",
  pattern: "Count across halves while merging",
  templateName: "count-across-halves-while-merging",
  title: "Reverse Pairs",
  similarProblems: [
    { number: 315, title: "Count of Smaller Numbers After Self", relation: 'similar_to', pattern: "count across halves while merging" },
    { number: 327, title: "Count of Range Sum", relation: 'similar_to', pattern: "count across halves while merging" },
  ],
  code: python,
  commonChanges: [
    { name: "Pair test", text: "Change the multiplier and the two pointer test changes with it." },
    { name: "Data structure", text: "A Fenwick tree over ranks gives the same count." },
  ],
  patterns: [
    { name: "Two sorted halves", text: "Each half is sorted, so a moving pointer counts cross pairs in linear time." },
    { name: "Count then merge", text: "Count first, then merge normally to keep the order for the parent." },
  ],
};
