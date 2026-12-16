// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const CODE = `def find_peaks(mountain):
    peaks = []
    for i in range(1, len(mountain) - 1):   # ends can never be inner peaks
        if mountain[i] > mountain[i - 1] and mountain[i] > mountain[i + 1]:
            peaks.append(i)
    return peaks
`;

export const template = {
  category: 'Arrays',
  pattern: 'Local neighbour comparison',
  templateName: 'neighbour-peak-scan',
  title: 'Find the peaks',
  similarProblems: [
    { number: 852, title: "Peak Index in a Mountain Array", relation: "similar_to", pattern: "find an index higher than its neighbours" },
    { number: 162, title: "Find Peak Element", relation: "similar_to", pattern: "peak search" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Boundary rule", text: "Include the ends only when the statement treats them as peaks." },
    { name: "Strictness", text: "Use >= instead of > when equal values count as peaks." },
  ],
  patterns: [
    { name: "One pass", text: "Each position needs only its two neighbours, so one scan is enough." },
    { name: "Skip ends", text: "The first and last index are excluded from the inner range." },
    { name: "Interior only", text: "Only indices 1 to n - 2 can be peaks since they need two neighbours." },
  ],
};
