// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Count one letter, then turn the count into a rounded-down percentage of the length.

const SIMILAR = [
  { number: 1941, title: "Check if All Characters Have Equal Number of Occurrences", relation: "general_pattern", pattern: "count each character" },
  { number: 387, title: "First Unique Character in a String", relation: "general_pattern", pattern: "a frequency table over characters" },
  { number: 1422, title: "Maximum Score After Splitting a String", relation: "general_pattern", pattern: "prefix counts of a symbol" },
];

const CODE = `def percentage_letter(s, letter):
    count = 0
    for ch in s:
        if ch == letter:
            count += 1
    return count * 100 // len(s)
`;

export const template = {
  category: "String",
  pattern: "Count a symbol and take a percentage",
  templateName: "count-and-percent-floor",
  title: "Percentage of one letter in a string",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Rounding", text: "Use rounding up or to two decimals when the statement changes." },
    { name: "Case", text: "Lower-case both sides when matching should ignore case." },
    { name: "Several letters", text: "Count a set of letters at once." },
  ],
  patterns: [
    { name: "Single pass count", text: "One loop counts matches with no extra memory." },
    { name: "Integer division", text: "Multiplying first and dividing with floor keeps the answer exact." },
    { name: "Length as divisor", text: "The total is the string length, not the count of other letters." },
  ],
};
