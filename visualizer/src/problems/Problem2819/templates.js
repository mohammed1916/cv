// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: pair the costs and sort. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1833, title: "Maximum Ice Cream Bars", relation: "similar_to", pattern: "sort by cost then take greedily" },
  { number: 1029, title: "Two City Scheduling", relation: "similar_to", pattern: "sort by the difference between options" },
];

const CODE = "def minimum_relative_loss(prices, queries):\n    answers = []\n    for k, m in queries:\n        values = []\n        for p in prices:\n            bob = min(p, k)\n            alice = p - bob\n            values.append(bob - alice)\n        values.sort()\n        answers.append(sum(values[:m]))\n    return answers\n";

export const template = {
  category: "Greedy",
  pattern: "Pair the costs and sort",
  templateName: "pair-costs-sort",
  title: "Minimum Relative Loss After Buying Chocolates",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Relative loss", text: "Loss is the change in price from buying items in order." },
    { name: "Choice", text: "Each purchase is a choice of order." },
    { name: "Empty list", text: "A list with one item has no loss." },
  ],
  patterns: [
    { name: "Sort prices", text: "Sorting exposes the best and worst choices." },
    { name: "Pair from both ends", text: "Take the smallest and largest in turn." },
  ],
};
