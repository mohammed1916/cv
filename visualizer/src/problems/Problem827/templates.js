// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 695, title: "Max Area of Island", relation: 'similar_to', pattern: "area of one connected component" },
  { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "label connected land" },
  { number: 463, title: "Island Perimeter", relation: 'similar_to', pattern: "analyse the cells of an island" },
];

export const template = {
  category: "Grid search",
  pattern: "Label components, then merge",
  templateName: "making-a-large-island",
  title: "Making A Large Island",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Edit rule", text: "Flip one cell; the label sums change if you flip more." },
    { name: "Labels", text: "Store each island size under a unique id." },
  ],
  patterns: [
    { name: "Unique neighbours", text: "Count each neighbouring island only once." },
    { name: "Size by id", text: "Precompute sizes so each water cell is checked in constant time." },
  ],
};
