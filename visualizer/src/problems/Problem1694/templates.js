// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Chunk by rule.
import { python } from './algorithm';

const SIMILAR = [
  { number: 68, title: "Text Justification", relation: 'similar_to', pattern: "layout by size rules" },
  { number: 1507, title: "Reformat Date", relation: 'similar_to', pattern: "string reformatting" },
];

export const template = {
  category: "String",
  pattern: "Chunk by rule",
  templateName: 'problem1694-main',
  title: "Reformat Phone Number",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Group size", text: "Change the block size." },
    { name: "Remainder", text: "Change the last block rule." },
  ],
  patterns: [
    { name: "Clean first", text: "Strip separators before grouping." },
    { name: "Handle the tail", text: "Last digits need a special case." },
  ],
};
