// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = "def most_expensive_unbuyable(a, b):\n    limit = a * b\n    reach = [False] * (limit + 1)\n    reach[0] = True\n    largest = 0\n    for x in range(1, limit + 1):\n        if (x >= a and reach[x - a]) or (x >= b and reach[x - b]):\n            reach[x] = True\n        else:\n            largest = x\n    return largest\n";

export const template = {
  category: "Math",
  pattern: "Math + Number Theory",
  templateName: "most-expensive-item-that-can-not-be-bought",
  title: "Most Expensive Item That Can Not Be Bought",
  similarProblems: [
    { number: 322, title: "Coin Change", relation: "similar_to", pattern: "which amounts can be paid with given coins" },
    { number: 1250, title: "Check If It Is a Good Array", relation: "similar_to", pattern: "coprime values and what they can reach" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Not coprime", text: "If the two values share a factor, no largest unreachable price exists." },
    { name: "Three coins", text: "With three values, use a DP table of reachable prices." },
  ],
  patterns: [
    { name: "Core idea", text: "With two distinct prime coin values, find the largest price that no mix of the coins can pay. A marking table shows every payable price." },
    { name: "Frobenius number", text: "For two coprime values a and b, the largest unreachable amount is a*b - a - b." },
    { name: "Mark table", text: "A marking table of reachable prices can confirm the formula for small values." },
  ],
};
