// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def max_area_of_longest_diagonal(dimensions):
    best_diag, best_area = -1, 0
    for length, width in dimensions:
        diag = length * length + width * width      # squared diagonal avoids a root
        area = length * width
        if diag > best_diag or (diag == best_diag and area > best_area):
            best_diag, best_area = diag, area
    return best_area
`;

export const template = {
  category: 'Scanning',
  pattern: 'Best by ordered keys',
  templateName: 'best-by-key-scan',
  title: 'Maximum area of longest diagonal rectangle',
  similarProblems: [
    { number: 1828, title: "Queries on Number of Points Inside a Circle", relation: "similar_to", pattern: "use squared distance to avoid square roots" },
    { number: 973, title: "K Closest Points to Origin", relation: "similar_to", pattern: "compare squared distances" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Primary key", text: "Change the first comparison to the measure the question ranks by." },
    { name: "Tie break", text: "Change the second comparison when ties use a different value." },
  ],
  patterns: [
    { name: "Squared measure", text: "Compare squared lengths to avoid square roots." },
    { name: "Lexicographic best", text: "Update only when the pair of keys is better in order." },
    { name: "Squared diagonal", text: "Use w squared plus h squared to skip square roots." },
  ],
};
