// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: channel rounding.
import { python } from './algorithm'

const SIMILAR = [
  { number: 504, title: "Base 7", relation: 'similar_to', pattern: "same channel rounding idea" },
  { number: 168, title: "Excel Sheet Column Title", relation: 'similar_to', pattern: "same channel rounding idea" },
];

export const template = {
  category: "Math",
  pattern: "Channel rounding",
  templateName: "channel-round",
  title: "Similar RGB Color",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rounding", text: "Round each channel to a multiple of seventeen." },
    { name: "Output", text: "Format with two hex digits." },
  ],
  patterns: [
    { name: "Independent channels", text: "Solve red, green and blue separately." },
    { name: "Nearest multiple", text: "Divide by seventeen and round." },
  ],
};
