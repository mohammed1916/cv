// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 158, title: "Read N Characters Given Read4 II - Call multiple times", relation: "similar_to", pattern: "keep leftovers between calls" },
  { number: 68, title: "Text Justification", relation: "similar_to", pattern: "process text in chunks" },
  { number: 443, title: "String Compression", relation: "similar_to", pattern: "read groups while writing results" },
];

export const template = {
  category: "Simulation",
  pattern: "Chunked reading",
  templateName: "read4-chunks",
  title: "Read N Characters Given Read4",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Chunk size", text: "Change four to another block size in the loop." },
    { name: "Repeated calls", text: "Keep a buffer with a pointer to carry unread characters across calls." },
  ],
  patterns: [
    { name: "Loop until done", text: "Stop when n is reached or the helper returns nothing." },
    { name: "Copy the smaller part", text: "Copy the smaller of the chunk and what is still needed." },
  ],
};
