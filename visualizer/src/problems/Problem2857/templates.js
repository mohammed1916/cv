import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "General",
  pattern: "General approach",
  templateName: "count-pairs-of-points-with-distance-k",
  title: "Count Pairs of Points With Distance k",
  similarProblems: [
    { number: 1010, title: "Pairs of Songs With Total Durations Divisible by 60", relation: "similar_to", pattern: "count earlier partners through a hash map of needed values" },
    { number: 1711, title: "Count Good Meals", relation: "similar_to", pattern: "for each item, look up every allowed partner value in a map" },
  ],
  code: python,
  commonChanges: [
    { name: "Other distance rule", text: "If the distance changes, change the set of partner values you look up; the hash-map scan stays the same." },
    { name: "Larger k", text: "Try every split of k into two parts, so the work grows with k, not with the number of earlier points." },
  ],
  patterns: [
    { name: "Count Pairs of Points With Distance k", text: "XOR is its own inverse, so each earlier point can be found by a hash lookup for every split of k between the two coordinates." },
    { name: "Count before insert", text: "Look up partners among earlier points first, then store the current point, so a point never pairs with itself." },
    { name: "Repeated points", text: "Store a count per coordinate pair so identical points each add their own pairs." },
  ],
};
