// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Matrix",
  pattern: "Scan along four rays",
  templateName: "problem999-scan-along-four-rays",
  title: "Available Captures for Rook",
  similarProblems: [
    { number: 657, title: "Robot Return to Origin", relation: 'similar_to', pattern: "directions on a grid" },
    { number: 1041, title: "Robot Bounded In Circle", relation: 'similar_to', pattern: "direction vectors" },
  ],
  code: python,
  commonChanges: [
    { name: "Blocker", text: "A friendly piece blocks the ray; a pawn is captured and stops the ray." },
    { name: "Directions", text: "Use four direction vectors and loop over them." },
  ],
  patterns: [
    { name: "Find the rook", text: "Scan once for the starting cell." },
    { name: "Four rays", text: "Walk each ray until a piece or the edge." },
  ],
};
