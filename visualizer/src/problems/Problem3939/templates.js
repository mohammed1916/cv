import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "Tree DP",
  pattern: "Pick or skip with residue counts",
  templateName: "count-non-adjacent-subsets-in-a-rooted-tree",
  title: "Count Non Adjacent Subsets in a Rooted Tree",
  similarProblems: [
    { number: 337, title: "House Robber III", relation: "similar_to", pattern: "non-adjacent choice on a rooted tree" },
    { number: 198, title: "House Robber", relation: "similar_to", pattern: "choose non-adjacent items" },
  ],
  code: python,
  commonChanges: [
    { name: "Maximise the sum", text: "Replace the residue arrays by a maximum for each pick state." },
    { name: "Exactly j picks", text: "Add the number of picks as a second dimension." },
    { name: "Another modulus", text: "Change k; the arrays are k wide." },
  ],
  patterns: [
    { name: "Two states per node", text: "Keep the subset counts per residue when the node is picked and when it is not." },
    { name: "Combine children", text: "Merge children by convolving their residue arrays modulo k." },
  ],
};
