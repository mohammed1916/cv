// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan the batteries left to right, testing each one still positive and draining every later one by one.

const SIMILAR = [
  { number: 1480, title: "Running Sum of 1d Array", relation: "general_pattern", pattern: "a left-to-right running pass" },
  { number: 1672, title: "Richest Customer Wealth", relation: "general_pattern", pattern: "a simple scan with a tally" },
  { number: 2, title: "Add Two Numbers", relation: "general_pattern", pattern: "a carry passed forward" },
];

const CODE = `def count_tested(batteries):
    tested = 0
    for i in range(len(batteries)):
        if batteries[i] > 0:
            tested += 1
            for j in range(i + 1, len(batteries)):
                batteries[j] = max(0, batteries[j] - 1)
    return tested
`;

export const template = {
  category: "Simulation",
  pattern: "Scan and drain forward",
  templateName: "scan-drain-count",
  title: "Count tested devices after test operations",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Drain amount", text: "Change the drain step when each test removes more." },
    { name: "Order", text: "Scan from the other end when the test order is reversed." },
    { name: "Output", text: "Return the remaining batteries when asked." },
  ],
  patterns: [
    { name: "Left to right", text: "Each device is judged once, at its turn." },
    { name: "Forward effect", text: "A test changes only the devices that come after it." },
    { name: "Clamp at zero", text: "A battery never goes below zero." },
  ],
};
