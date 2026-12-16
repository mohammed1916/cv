// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the occurrence search: find all match positions, then use two sorted lists to check the distance rule.

const SIMILAR = [
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'find every match position with a linear-time search' },
];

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
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Distance', text: 'Change the window test when the distance rule is different.' },
    { name: 'Matcher', text: 'Use a linear-time matcher such as KMP when the text is large.' },
  ],
  patterns: [
    { name: 'Sorted matches', text: 'Match lists are already sorted, so a pointer moves once.' },
    { name: 'Nearest in range', text: 'A pointer finds the nearest partner inside the window.' },
  ],
};
