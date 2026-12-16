// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 443, title: "String Compression", relation: "similar_to", pattern: "run-length scan that writes a letter and a count" },
  { number: 38, title: "Count and Say", relation: "similar_to", pattern: "read runs left to right and describe each one" },
];

export const template = {
  category: 'String',
  pattern: 'Run-length scan',
  templateName: 'problem3163-main',
  title: 'String Compression III',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Run cap", text: "Change the cap of nine to the limit in the statement; each full chunk is written on its own." },
    { name: "Skip ones", text: "Omit the count when a run has length one, as the in-place version does." },
    { name: "Multi-digit counts", text: "Remove the cap and write the whole count as digits." },
  ],
  patterns: [
    { name: "Run scan", text: "Walk the string once and stop each run when the letter changes or the cap is hit." },
    { name: "Chunked output", text: "A long run becomes several letter-and-count pairs." },
    { name: "Empty or single", text: "Handle one-letter input without reading past the end." },
  ],
};
