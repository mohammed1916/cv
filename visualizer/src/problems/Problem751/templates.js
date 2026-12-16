// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: largest aligned block.
import { python } from './algorithm'

const SIMILAR = [
  { number: 93, title: "Restore IP Addresses", relation: 'similar_to', pattern: "same largest aligned block idea" },
  { number: 468, title: "Validate IP Address", relation: 'similar_to', pattern: "same largest aligned block idea" },
];

export const template = {
  category: "Bit manipulation",
  pattern: "Largest aligned block",
  templateName: "aligned-block-cover",
  title: "IP to CIDR",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Alignment", text: "A block must start at an address divisible by its size." },
    { name: "Remaining count", text: "Never let a block pass the end of the range." },
  ],
  patterns: [
    { name: "Lowest set bit", text: "It gives the biggest block allowed at this address." },
    { name: "Shrink to fit", text: "Halve the block until it fits the remaining count." },
  ],
};
