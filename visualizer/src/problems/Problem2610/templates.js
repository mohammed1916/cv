// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Send the k-th copy of each value to row k, so no row repeats a value and the row count equals the largest count.

const SIMILAR = [
  { number: 1, title: "Two Sum", relation: "general_pattern", pattern: "a hash map tracks what was seen" },
  { number: 349, title: "Intersection of Two Arrays", relation: "general_pattern", pattern: "a set of seen values" },
  { number: 2404, title: "Most Frequent Even Element", relation: "general_pattern", pattern: "frequency counting" },
];

const CODE = `def to_rows(nums):
    rows = []
    seen = {}
    for x in nums:
        k = seen.get(x, 0)
        if k == len(rows):
            rows.append([])
        rows[k].append(x)
        seen[x] = k + 1
    return rows
`;

export const template = {
  category: "Hash Table",
  pattern: "Fill rows by occurrence count",
  templateName: "occurrence-rows-fill",
  title: "Convert an array into a 2D array with conditions",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Row rule", text: "Change the row choice when rows must hold a different limit." },
    { name: "Size", text: "Pad rows when they must have equal length." },
    { name: "Output", text: "Return counts when the statement asks for them." },
  ],
  patterns: [
    { name: "Occurrence index", text: "The k-th copy of a value goes to row k." },
    { name: "Grow on demand", text: "A new row starts only when a count reaches the row count." },
    { name: "Hash count", text: "A hash map keeps the count of each value." },
  ],
};
