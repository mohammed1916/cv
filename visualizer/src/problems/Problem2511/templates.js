// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Scan the forts and measure the gap between each pair of opposite boundary forts whose interior is all enemy forts.

const SIMILAR = [
  { number: 42, title: "Trapping Rain Water", relation: "similar_to", pattern: "two boundaries bound an inner stretch" },
  { number: 11, title: "Container With Most Water", relation: "similar_to", pattern: "two pointers at the ends" },
  { number: 1423, title: "Maximum Points You Can Obtain from Cards", relation: "general_pattern", pattern: "a window between two ends" },
];

const CODE = `def capture_forts(forts):
    best = 0
    last_own = -1
    for i, f in enumerate(forts):
        if f == 1 or f == -1:
            if last_own >= 0 and forts[last_own] == -f and f != 0:
                if all(x == 0 for x in forts[last_own + 1:i]):
                    best = max(best, i - last_own - 1)
            last_own = i
    return best
`;

export const template = {
  category: "Two Pointers",
  pattern: "Span between opposite boundaries",
  templateName: "boundary-span-scan",
  title: "Maximum enemy forts that can be captured",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Boundary rule", text: "Change the check when the captured stretch needs other values." },
    { name: "Side", text: "Scan from the other end when the forts are mirrored." },
    { name: "Ties", text: "Keep the first best span when ties need a specific answer." },
  ],
  patterns: [
    { name: "Opposite ends", text: "Only opposite boundary forts can capture a stretch." },
    { name: "Interior check", text: "The inside must be all one kind of fort." },
    { name: "Last seen", text: "Remember the last boundary fort to measure each span." },
  ],
};
