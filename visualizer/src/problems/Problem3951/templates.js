// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: minimum energy over segments. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 746, title: "Min Cost Climbing Stairs", relation: "similar_to", pattern: "cost to reach each step" },
  { number: 198, title: "House Robber", relation: "similar_to", pattern: "choices with a state" },
];

const CODE = "def min_energy(n, brightness, intervals):\n    need = (brightness + 2) // 3\n    blocks = []\n    for start, end in sorted(intervals):\n        if blocks and start <= blocks[-1][1]:\n            blocks[-1][1] = max(blocks[-1][1], end)\n        else:\n            blocks.append([start, end])\n    energy = 0\n    for start, end in blocks:\n        energy += need * (end - start + 1)\n    return energy\n";

export const template = {
  category: "Dynamic Programming",
  pattern: "Minimum energy over segments",
  templateName: "minimum-energy-segments",
  title: "Minimum Energy to Maintain Brightness",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Energy", text: "Each segment adds energy." },
    { name: "Brightness", text: "Brightness must stay at or above a target." },
    { name: "Minimum", text: "The answer is the least energy." },
  ],
  patterns: [
    { name: "State by level", text: "Track best energy per brightness level." },
    { name: "Extend", text: "Each segment extends the best states." },
  ],
};
