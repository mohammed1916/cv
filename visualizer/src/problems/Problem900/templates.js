// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 284, title: "Peeking Iterator", relation: 'similar_to', pattern: "wrap an iterator with extra behaviour" },
  { number: 341, title: "Flatten Nested List Iterator", relation: 'similar_to', pattern: "iterate over a nested encoding" },
  { number: 604, title: "Design Compressed String Iterator", relation: 'similar_to', pattern: "read a run-length string lazily" },
];

export const template = {
  category: "Design",
  pattern: "Lazy iteration over runs",
  templateName: "rle-iterator",
  title: "RLE Iterator",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Pointer", text: "Keep an index and the amount consumed in the current run." },
    { name: "Empty", text: "Return -1 when no values remain." },
  ],
  patterns: [
    { name: "Skip whole runs", text: "Subtract a whole run when the request exceeds it." },
    { name: "Shrink the current run", text: "Otherwise reduce the run and stop." },
  ],
};
