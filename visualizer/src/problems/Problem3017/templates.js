import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: "Math",
  pattern: "Math approach",
  templateName: "count-the-number-of-houses-at-a-certain-distance-ii",
  title: "Count the Number of Houses at a Certain Distance II",
  similarProblems: [
    { number: 3015, title: "Count the Number of Houses at a Certain Distance I", relation: "variation_of", pattern: "smaller version of the same problem" },
    { number: 1334, title: "Find the City With the Smallest Number of Neighbors at a Threshold Distance", relation: "similar_to", pattern: "shortest distances between all pairs" },
  ],
  code: python,
  commonChanges: [
    { name: "Several extra edges", text: "Several extras need full shortest paths between pairs." },
    { name: "Order of pairs", text: "Double the count if ordered pairs are needed." },
  ],
  patterns: [
    { name: "Count the Number of Houses at a Certain Distance II", text: "Houses sit on a line with one extra cable between two houses; count ordered pairs at each shortest distance." },
    { name: "Difference array", text: "Add pair counts over distance ranges, then take a prefix sum." },
    { name: "Cycle case", text: "The extra street makes a cycle, so split pairs by where they fall around it." },
  ],
};
