// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: greedy coverage of a range. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: "similar_to", pattern: "coins sorted by value" },
  { number: 330, title: "Patching Array", relation: "variation_of", pattern: "extend coverage by the smallest missing value" },
];

const CODE = "def minimum_coins_to_add(coins, target):\n    cs = sorted(coins)\n    reach = 0\n    added = 0\n    i = 0\n    while reach < target:\n        if i < len(cs) and cs[i] <= reach + 1:\n            reach += cs[i]\n            i += 1\n        else:\n            reach += reach + 1\n            added += 1\n    return added\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy coverage of a range",
  templateName: "greedy-coverage-range",
  title: "Minimum Number of Coins to be Added",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Coverage", text: "Coins must let every value from 1 to the target be formed." },
    { name: "Added coins", text: "The answer is the number of coins added." },
    { name: "Gaps", text: "A gap in coverage needs a coin of the gap value." },
  ],
  patterns: [
    { name: "Extend the reach", text: "Each coin extends the reachable range." },
    { name: "Add the gap", text: "When a gap appears, add a coin equal to it." },
  ],
};
