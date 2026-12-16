// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Walk the root path while a bit trie answers the maximum XOR.
import { python } from './algorithm';

const SIMILAR = [
  { number: 421, title: "Maximum XOR of Two Numbers in an Array", relation: 'similar_to', pattern: "bit trie that maximises XOR" },
  { number: 1707, title: "Maximum XOR With an Element From Array", relation: 'similar_to', pattern: "offline queries with a bit trie" },
];

export const template = {
  category: "Trie and tree",
  pattern: "Bit trie over a root path",
  templateName: "bit-trie-root-path",
  title: "Maximum XOR on a root path",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Trie contents", text: "Insert on entering a node and remove on leaving, so the trie always holds the current root path." },
    { name: "Query form", text: "Change the question from maximum XOR to another bitwise goal; the trie walk picks bits differently." },
  ],
  patterns: [
    { name: "Greedy per bit", text: "From the top bit, prefer the opposite bit when it exists." },
    { name: "Offline queries", text: "Group queries by node and answer them during one depth-first walk." },
  ],
};
