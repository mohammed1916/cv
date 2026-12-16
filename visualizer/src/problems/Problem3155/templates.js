// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1833, title: "Maximum Ice Cream Bars", relation: "similar_to", pattern: "spend a budget on the cheapest items first" },
  { number: 2279, title: "Maximum Bags With Full Capacity of Rocks", relation: "similar_to", pattern: "greedy count limited by a budget" },
];

const CODE = "def max_upgradable_servers(centers):\n    results = []\n    for servers, money, sell, cost in centers:\n        best = 0\n        for k in range(servers, -1, -1):\n            sold = servers - k\n            funds = money + sell * sold\n            if funds >= cost * k:\n                best = k\n                break\n        results.append(best)\n    return results\n";

export const template = {
  category: "Greedy",
  pattern: "Greedy budget per server",
  templateName: "greedy-budget-servers",
  title: "Maximum Number of Upgradable Servers",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Faster search", text: "Feasibility is monotone in the count, so binary search the count instead of scanning down." },
    { name: "Sale price", text: "Change the money gained per sold server; the test is money plus sale gains against the upgrade cost." },
    { name: "Shared budget", text: "If centers shared one budget the loop would need one global sort, not independent searches." },
  ],
  patterns: [
    { name: "Per-center scan", text: "Each data center is solved on its own by trying the number of upgraded servers." },
    { name: "Sell the rest", text: "Every server not upgraded is sold, which adds to the available money." },
    { name: "Largest feasible", text: "Take the largest count whose total cost fits the funds." },
  ],
};
