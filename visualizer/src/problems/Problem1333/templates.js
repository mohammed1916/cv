// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Pattern: Filter then sort by a key tuple.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1366, title: "Rank Teams by Votes", relation: "similar_to", pattern: "sort with a multi-part comparison" },
  { number: 1636, title: "Sort Array by Increasing Frequency", relation: "similar_to", pattern: "sort by one key, then break ties with another" },
  { number: 937, title: "Reorder Data in Log Files", relation: "similar_to", pattern: "split into groups, then sort one group by key" },
];

export const template = {
  category: "Filtering and Sorting",
  pattern: "Filter then sort by a key tuple",
  templateName: "filter-then-sort-by-a-key-tuple",
  title: "Filter Restaurants by Vegan-Friendly, Price and Distance",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Filter set", text: "Add or drop a filter condition; the sort stays the same." },
    { name: "Key order", text: "Reorder or reverse the key tuple to change which field decides first." },
  ],
  patterns: [
    { name: "Filter before sort", text: "Dropping rows first keeps the sort small and the output exact." },
    { name: "Tie-break by id", text: "A final unique key makes the order fully determined." },
  ],
};
