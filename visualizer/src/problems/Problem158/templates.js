// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 157, title: "Read N Characters Given Read4", relation: "similar_to", pattern: "one call only" },
  { number: 155, title: "Min Stack", relation: "similar_to", pattern: "state kept between calls" },
  { number: 146, title: "LRU Cache", relation: "similar_to", pattern: "design with persistent state" },
];

export const template = {
  category: "Simulation",
  pattern: "Buffer carried across calls",
  templateName: "read4-buffer",
  title: "Read N Characters Given Read4 II - Call multiple times",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Chunk size", text: "Change the block size and the buffer length together." },
    { name: "Reset", text: "Clear the buffer pointer when a new file is opened." },
  ],
  patterns: [
    { name: "Persistent buffer", text: "Keep the chunk, a read pointer and a fill count in the object." },
    { name: "Refill when empty", text: "Call the helper only when the buffer has no unread characters." },
  ],
};
