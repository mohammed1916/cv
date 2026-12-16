// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pair each student with a seat so the total walking distance is smallest.
import { python } from './algorithm';

const SIMILAR = [
  { number: 455, title: "Assign Cookies", relation: 'similar_to', pattern: "sort both lists and match greedily" },
  { number: 561, title: "Array Partition", relation: 'similar_to', pattern: "sorted neighbours give the best pairing" },
  { number: 1029, title: "Two City Scheduling", relation: 'similar_to', pattern: "sort by a cost difference then split" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort both sides and pair",
  templateName: "sorted-pairing",
  title: "Minimum Number of Moves to Seat Everyone",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Different cost", text: "Replace the absolute gap with the cost your problem uses, keeping the sorted pairing." },
    { name: "Unequal sizes", text: "Match only as many pairs as the smaller list allows." },
  ],
  patterns: [
    { name: "Sort then zip", text: "Order both lists so crossing assignments never help." },
    { name: "Sum of gaps", text: "Add one difference per pair as you walk." },
  ],
};
