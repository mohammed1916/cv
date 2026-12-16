// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the start times and the end times separately, then count active flowers at each arrival.

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "sorted starts and ends sweep through time" },
  { number: 1094, title: "Car Pooling", relation: "similar_to", pattern: "count events active at each point" },
  { number: 352, title: "Data Stream as Disjoint Intervals", relation: "general_pattern", pattern: "keep interval boundaries sorted" },
];

const CODE = `import bisect

def flowers_in_bloom(flowers, people):
    starts = sorted(f[0] for f in flowers)
    ends = sorted(f[1] for f in flowers)
    answer = []
    for t in people:
        started = bisect.bisect_right(starts, t)
        ended = bisect.bisect_left(ends, t)
        answer.append(started - ended)
    return answer
`;

export const template = {
  category: "Sorting",
  pattern: "Sorted events with two pointers",
  templateName: "sorted-events-two-pointers",
  title: "Flowers in full bloom at each arrival time",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Boundary", text: "Change bisect side when the end is inclusive." },
    { name: "Query order", text: "Sort the queries first when the answers must be found in sweep order." },
    { name: "Weight", text: "Add a weight array when flowers differ in value." },
  ],
  patterns: [
    { name: "Two sorted lists", text: "Counting starts and ends separately avoids checking every flower." },
    { name: "Binary search counts", text: "Each arrival time gets its counts in logarithmic time." },
    { name: "Subtract finished", text: "Started minus ended gives the number active." },
  ],
};
