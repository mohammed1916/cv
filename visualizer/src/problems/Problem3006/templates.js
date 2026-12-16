// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def beautiful_indices(s, a, b, k):
    result = []
    for i in range(len(s) - len(a) + 1):
        if s[i:i + len(a)] != a:
            continue
        for j in range(len(s) - len(b) + 1):
            if s[j:j + len(b)] == b and abs(i - j) <= k:
                result.append(i)            # a match of b is close enough to this match of a
                break
    return result
`;

export const template = {
  category: 'Strings',
  pattern: 'Two pattern matches within a distance',
  templateName: 'two-pattern-distance-scan',
  title: 'Positions where one pattern has a close match of another',
  similarProblems: [
    { number: 3008, title: "Find Beautiful Indices in the Given Array II", relation: "variation_of", pattern: "same task with larger input" },
    { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "prerequisite", pattern: "find occurrences of a substring" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Faster search", text: "Use a precomputed match list for each pattern, then merge them in order." },
    { name: "Distance rule", text: "Change the distance test to a range or to a one-sided test." },
    { name: "Output", text: "Return the matching positions of the second pattern instead, by swapping roles." },
  ],
  patterns: [
    { name: "Matches first", text: "Find all matches of each pattern, then combine them." },
    { name: "Stop at the first close one", text: "One nearby match is enough for a position of the first pattern." },
    { name: "Absolute distance", text: "Closeness is measured as the size of the gap between starts." },
  ],
};
