// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `from collections import Counter

def equal_pairs(grid):
    cols = Counter(tuple(col) for col in zip(*grid))
    return sum(cols[tuple(row)] for row in grid)
`;

export const template = {
  category: "Hashing",
  pattern: "Count keys, then look up each key",
  templateName: "count-then-lookup",
  title: "Count equal rows and columns",
  similarProblems: [
    { number: 49, title: "Group Anagrams", relation: "similar_to", pattern: "use a whole row as a hashable key" },
    { number: 867, title: "Transpose Matrix", relation: "similar_to", pattern: "read columns as rows" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Order ignored", text: "If order does not matter, sort each row and column before counting." },
    { name: "Large grid", text: "Hash the row and column to a number to keep the keys small." },
  ],
  patterns: [
    { name: "Row counts", text: "Store every row as a tuple and count how many times each appears." },
    { name: "Column lookup", text: "Turn each column into a tuple and add the count of that key." },
  ],
};
