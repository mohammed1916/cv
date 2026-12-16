// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 136, title: "Single Number", relation: "similar_to", pattern: "XOR cancels values that appear an even number of times" },
  { number: 260, title: "Single Number III", relation: "similar_to", pattern: "XOR plus counting to isolate values" },
  { number: 137, title: "Single Number II", relation: "similar_to", pattern: "count-based filter on how often a value appears" },
];

const CODE = `from collections import Counter

def duplicate_xor(nums):
    counts = Counter(nums)
    result = 0
    for value, times in counts.items():
        if times == 2:
            result ^= value          # only values seen exactly twice contribute
    return result
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Exact count filter then XOR',
  templateName: 'exact-count-xor',
  title: 'Find the XOR of numbers which appear twice',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Count rule", text: "Change the count test when values must appear a different number of times." },
    { name: "Operator", text: "Combine with sum or OR instead of XOR when the statement asks for that." },
    { name: "Empty result", text: "Return zero when no value passes the count test." },
  ],
  patterns: [
    { name: "Count then combine", text: "Count first, then combine only the values that pass the test." },
    { name: "XOR identity", text: "XOR of a value with itself is zero and with zero is the value, so zero is the right start." },
  ],
};
