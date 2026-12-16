// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Flatten index mapping",
  templateName: "flatten-index-mapping",
  title: "Reshape the Matrix",
  similarProblems: [
    { number: 54, title: "Spiral Matrix", relation: 'similar_to', pattern: "flatten index mapping" },
    { number: 48, title: "Rotate Image", relation: 'similar_to', pattern: "flatten index mapping" },
  ],
  code: python,
  commonChanges: [
    { name: "Order", text: "Fill by columns for column-major reshaping." },
    { name: "Check", text: "Compare total cells before copying." },
  ],
  patterns: [
    { name: "Flat index", text: "Cell k is row k divided by columns and column k modulo columns." },
    { name: "Same count", text: "The two shapes must hold the same number of cells." },
  ],
};
