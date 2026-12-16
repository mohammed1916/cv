// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'General',
  pattern: 'Map each key letter to the next plain letter in a hash table, then translate the message one character at a time.',
  templateName: 'decode-the-message',
  title: 'Decode the Message',
  similarProblems: [
    { number: 205, title: "Isomorphic Strings", relation: "similar_to", pattern: "build a letter-to-letter map as you scan" },
    { number: 1309, title: "Decrypt String from Alphabet to Integer Mapping", relation: "similar_to", pattern: "translate symbols using a fixed table" },
  ],
  code: python,
  commonChanges: [
    { name: "Key order", text: "Assign letters in the order of first appearance, skipping spaces and repeats." },
    { name: "Unknown characters", text: "Leave spaces unchanged, and any character missing from the map unchanged too." },
  ],
  patterns: [
    { name: "Build the cipher", text: "Walk the key once and give each new letter the next plain letter." },
    { name: "Translate", text: "Map each message character through the table, copying spaces as they are." },
  ],
};
