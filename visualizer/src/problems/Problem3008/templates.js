// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def beautiful_indices(s, a, b, k):
    def positions(pattern):
        out, start = [], 0
        while True:
            i = s.find(pattern, start)
            if i == -1:
                return out
            out.append(i)
            start = i + 1
    A = positions(a)
    B = positions(b)
    result = []
    j = 0
    for i in A:
        while j < len(B) and B[j] < i - k:
            j += 1
        if j < len(B) and abs(B[j] - i) <= k:  # nearest b-position in range
            result.append(i)
    return result
`;

export const template = {
  category: 'Strings',
  pattern: 'Matches with a two-pointer distance check',
  templateName: 'matches-two-pointer-distance',
  title: 'Find beautiful indices',
  similarProblems: [
    { number: 3006, title: "Find Beautiful Indices in the Given Array I", relation: "variation_of", pattern: "same task, smaller input" },
    { number: 28, title: "Find the Index of the First Occurrence in a String", relation: "prerequisite", pattern: "find occurrences of a substring" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Distance", text: "Change the window test when the distance rule is different." },
    { name: "Matcher", text: "Use a linear-time matcher such as KMP when the text is large." },
  ],
  patterns: [
    { name: "Sorted matches", text: "Match lists are already sorted, so a pointer moves once." },
    { name: "Nearest in range", text: "A pointer finds the nearest partner inside the window." },
    { name: "Sorted lists", text: "Both match lists are sorted, so one pointer moves forward only." },
  ],
};
