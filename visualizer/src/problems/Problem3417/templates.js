import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "zigzag-grid-traversal-with-skip",
  title: "Zigzag Grid Traversal With Skip",
  similarProblems: [
    { number: 54, title: 'Spiral Matrix', relation: 'similar_to', pattern: 'visit a grid in a custom order' },
    { number: 6, title: 'Zigzag Conversion', relation: 'similar_to', pattern: 'reverse every other row' },
  ],
  code: python,
  commonChanges: [
    { name: 'Skip rule', text: 'To keep other cells, change the parity test on the visit counter.' },
    { name: 'Column zigzag', text: 'To zigzag by columns, transpose the grid and reuse the order.' },
    { name: 'Return positions', text: 'Keep (row, col) instead of the value if positions are needed.' },
  ],
  patterns: [{ name: "Zigzag Grid Traversal With Skip", text: "Walk the grid in zigzag order, keeping every other cell by position, and return the kept values in order." }],
};
