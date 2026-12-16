// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: count adjacent equal pairs. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 1047, title: "Remove All Adjacent Duplicates In String", relation: "similar_to", pattern: "adjacent equal neighbours decide what changes" },
  { number: 1957, title: "Delete Characters to Make Fancy String", relation: "similar_to", pattern: "compare each position with its immediate neighbours" },
];

const CODE = "def color_the_array(n, queries):\n    colors = [0] * n\n    pairs = 0\n    out = []\n    for i, c in queries:\n        if colors[i]:                       # remove the old pairs first\n            if i > 0 and colors[i - 1] == colors[i]:\n                pairs -= 1\n            if i < n - 1 and colors[i + 1] == colors[i]:\n                pairs -= 1\n        colors[i] = c\n        if i > 0 and colors[i - 1] == c:    # then add the new pairs\n            pairs += 1\n        if i < n - 1 and colors[i + 1] == c:\n            pairs += 1\n        out.append(pairs)\n    return out\n";

export const template = {
  category: "Array",
  pattern: "Count adjacent equal pairs",
  templateName: "adjacent-equal-count",
  title: "Number of Adjacent Elements With the Same Color",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Recolour", text: "A change updates only the two neighbours of one index." },
    { name: "Pairs", text: "A pair is two adjacent cells of the same colour." },
    { name: "Uncoloured", text: "Uncoloured cells never form a pair." },
  ],
  patterns: [
    { name: "Local update", text: "Adjust the pair count by the neighbours before and after the change." },
    { name: "Track colours", text: "Keep the colour at each index." },
  ],
};
