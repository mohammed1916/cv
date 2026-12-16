// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Try each block ending and keep the best total per count of blocks.
import { python } from './algorithm';

const SIMILAR = [
  { number: 410, title: "Split Array Largest Sum", relation: 'similar_to', pattern: "splits an array into limited parts" },
  { number: 1043, title: "Partition Array for Maximum Sum", relation: 'similar_to', pattern: "best partition into blocks" },
];

export const template = {
  category: "Dynamic programming",
  pattern: "Partition DP over blocks",
  templateName: "block-partition-dp",
  title: "Minimum wasted space with resizes",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Waste measure", text: "Change the block cost from capacity times length minus sum to another cost." },
    { name: "Limit type", text: "Limit the block size instead of the number of blocks." },
  ],
  patterns: [
    { name: "Block cost", text: "Track the maximum and sum as a block grows." },
    { name: "State by count", text: "dp[i][j] uses i items and j resizes." },
  ],
};
