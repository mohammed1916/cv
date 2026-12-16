// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Template focus: Token scan.
import { python } from './algorithm';

const SIMILAR = [
  { number: 8, title: "String to Integer (atoi)", relation: 'similar_to', pattern: "scan with rules per character" },
  { number: 394, title: "Decode String", relation: 'similar_to', pattern: "parse a token stream" },
];

export const template = {
  category: "String",
  pattern: "Token scan",
  templateName: 'problem1678-main',
  title: "Goal Parser Interpretation",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Replacement", text: "Use string replace as a shortcut." },
    { name: "Tokens", text: "Add new tokens to the scan." },
  ],
  patterns: [
    { name: "Look ahead", text: "The next character decides the token." },
    { name: "Append result", text: "Build the output while scanning." },
  ],
};
