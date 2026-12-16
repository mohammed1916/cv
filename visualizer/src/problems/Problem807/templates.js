// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 2352, title: "Equal Row and Column Pairs", relation: 'similar_to', pattern: "compare rows with columns" },
  { number: 1572, title: "Matrix Diagonal Sum", relation: 'similar_to', pattern: "scan a grid with simple index rules" },
  { number: 766, title: "Toeplitz Matrix", relation: 'similar_to', pattern: "check a pattern across matrix cells" },
];

export const template = {
  category: "Matrix",
  pattern: "Row and column maxima",
  templateName: "max-increase-to-keep-city-skyline",
  title: "Max Increase to Keep City Skyline",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Cap rule", text: "The cap is the smaller of the row max and column max." },
    { name: "Output", text: "Return the total increase or the new grid." },
  ],
  patterns: [
    { name: "Precompute maxima", text: "Compute row and column maxima once, then use them for each cell." },
    { name: "Independent cells", text: "Each cell can be raised on its own because its cap does not depend on other changes." },
  ],
};
