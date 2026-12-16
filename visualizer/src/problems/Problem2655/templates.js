// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort the covered ranges, then sweep a cursor left to right; each stretch the cursor crosses before a covered range is a gap.

const SIMILAR = [
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "sort intervals then sweep" },
  { number: 57, title: "Insert Interval", relation: "similar_to", pattern: "a sweep over sorted intervals" },
  { number: 228, title: "Summary Ranges", relation: "general_pattern", pattern: "turn a sorted list into ranges" },
];

const CODE = `def uncovered_ranges(lo, hi, covered):
    covered = sorted(covered)
    gaps = []
    cursor = lo
    for a, b in covered:
        if a > cursor:
            gaps.append([cursor, a - 1])
        cursor = max(cursor, b + 1)
    if cursor <= hi:
        gaps.append([cursor, hi])
    return gaps
`;

export const template = {
  category: "Sorting",
  pattern: "Sorted ranges and a sweeping cursor",
  templateName: "sorted-ranges-cursor-gaps",
  title: "Find maximal uncovered ranges",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Bounds", text: "Change lo and hi when the search range differs." },
    { name: "Inclusive end", text: "Change the +1 step when ranges are half-open." },
    { name: "Merged output", text: "Merge touching ranges first when they must join." },
  ],
  patterns: [
    { name: "Sort then sweep", text: "Sorting lets one cursor visit the ranges in order." },
    { name: "Gap before range", text: "A gap exists when the next range starts past the cursor." },
    { name: "Cursor moves right", text: "The cursor only moves forward, so each range is seen once." },
  ],
};
