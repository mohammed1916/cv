// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Count substrings by the last seen positions.
import { python } from './algorithm';

const SIMILAR = [
  { number: 76, title: "Minimum Window Substring", relation: "similar_to", pattern: "window that must cover required letters" },
  { number: 992, title: "Subarrays with K Different Integers", relation: "similar_to", pattern: "counting windows by distinct values" },
  { number: 904, title: "Fruit Into Baskets", relation: "similar_to", pattern: "window limited by distinct kinds" },
];

export const template = {
  category: "Sliding Window",
  pattern: "Count substrings by the last seen positions",
  templateName: "count-substrings-by-the-last-seen-positions",
  title: "Number of Substrings Containing All Three Characters",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Letters", text: "Change the required set of letters." },
    { name: "Count vs length", text: "Return the shortest window instead of the number of windows." },
  ],
  patterns: [
    { name: "Last seen index", text: "The earliest of the last positions sets the count of valid starts." },
    { name: "One pass", text: "Each end position is handled once." },
  ],
};
