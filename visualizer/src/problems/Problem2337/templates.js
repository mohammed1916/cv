// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "String",
  pattern: "String approach",
  templateName: "move-pieces-to-obtain-a-string",
  title: "Move Pieces to Obtain a String",
  similarProblems: [
    { number: 777, title: "Swap Adjacent in LR String", relation: "similar_to", pattern: "L moves left and R moves right only" },
    { number: 392, title: "Is Subsequence", relation: "similar_to", pattern: "two pointers over two strings" },
  ],
  code: python,
  commonChanges: [
    { name: "Blank cells", text: "Skip blank cells in both strings with the two pointers." },
    { name: "One direction only", text: "If only one letter may move, only that letter needs the position test." },
  ],
  patterns: [
    { name: "Same order", text: "Remove the blanks and the two strings must match, since pieces cannot jump over each other." },
    { name: "Position test", text: "An L must not be to the right of its target and an R must not be to the left." },
  ],
};
