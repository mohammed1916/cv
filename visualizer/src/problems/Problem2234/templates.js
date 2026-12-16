// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2279, title: "Maximum Bags With Full Capacity of Rocks", relation: 'similar_to', pattern: "fill the cheapest items first" },
  { number: 1647, title: "Minimum Deletions to Make Character Frequencies Unique", relation: 'similar_to', pattern: "greedy over sorted values" },
  { number: 1648, title: "Sell Diminishing-Valued Colored Balls", relation: 'similar_to', pattern: "level the largest values" },
];

export const template = {
  category: "Greedy",
  pattern: "Sort, prefix cost, and two pointers",
  templateName: "maximum-total-beauty-of-the-gardens",
  title: "Maximum Total Beauty of the Gardens",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rewards", text: "Changing the rewards changes how many gardens to fill." },
    { name: "Targets", text: "Gardens already full are excluded first." },
  ],
  patterns: [
    { name: "Sort ascending", text: "Sorting lets prefix sums price the cost of raising the lowest gardens." },
    { name: "Choose full count", text: "Try each count of full gardens and level the rest." },
  ],
};
