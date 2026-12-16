// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try each of the eight directions from the move cell.
import { python } from './algorithm';

const SIMILAR = [
  { number: 794, title: "Valid Tic-Tac-Toe State", relation: 'similar_to', pattern: "reasoning about board lines" },
  { number: 529, title: "Minesweeper", relation: 'similar_to', pattern: "looks at all eight neighbours" },
];

export const template = {
  category: "Grid direction scan",
  pattern: "Eight direction walk",
  templateName: "eight-direction-scan",
  title: "Legal move on a board",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Count flips", text: "Count the pieces on each valid line to find the captures." },
    { name: "Other board", text: "Change the size or the required length." },
  ],
  patterns: [
    { name: "Direction table", text: "A list of eight steps drives the scan." },
    { name: "Stop conditions", text: "Stop at the edge, an empty cell or the mover's colour." },
  ],
};
